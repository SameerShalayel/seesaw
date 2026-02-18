import fs from "fs";
import path from "path";

export interface ModelConfig {
  id: string;
  name: string;
  apiKey: string;
}

function generateModelId(): string {
  return "model-" + Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
}

export interface VaultSettings {
  github: {
    token: string;
    owner: string;
    repo: string;
  };
  clickup: {
    token: string;
    listId: string;
    assignee: string;
  };
  models: ModelConfig[];
}

const VAULT_FILE = path.join(process.cwd(), ".vault-settings.json");

function loadFromDisk(): VaultSettings {
  try {
    if (fs.existsSync(VAULT_FILE)) {
      const raw = fs.readFileSync(VAULT_FILE, "utf-8");
      const data = JSON.parse(raw);
      console.log(`[Vault] Loaded settings from disk (${data.models?.length || 0} models)`);
      return {
        github: data.github || { token: "", owner: "", repo: "" },
        clickup: data.clickup || { token: "", listId: "", assignee: "" },
        models: (data.models || []).map((m: any) => ({
          id: m.id || generateModelId(),
          name: m.name || "",
          apiKey: m.apiKey || "",
        })),
      };
    }
  } catch (e: any) {
    console.error(`[Vault] Failed to load from disk:`, e.message);
  }
  return {
    github: { token: "", owner: "", repo: "" },
    clickup: { token: "", listId: "", assignee: "" },
    models: [],
  };
}

function saveToDisk(settings: VaultSettings) {
  try {
    fs.writeFileSync(VAULT_FILE, JSON.stringify(settings, null, 2), "utf-8");
  } catch (e: any) {
    console.error(`[Vault] Failed to save to disk:`, e.message);
  }
}

let vaultSettings: VaultSettings = loadFromDisk();

export function getVaultSettings(): VaultSettings {
  return vaultSettings;
}

export function setVaultSettings(settings: Partial<VaultSettings>) {
  if (settings.github) {
    vaultSettings.github = {
      token: settings.github.token || "",
      owner: settings.github.owner || "",
      repo: settings.github.repo || "",
    };
  }
  if (settings.clickup) {
    vaultSettings.clickup = {
      token: settings.clickup.token || "",
      listId: settings.clickup.listId || "",
      assignee: settings.clickup.assignee || "",
    };
  }
  if (settings.models) {
    vaultSettings.models = settings.models.map((m, i) => ({
      id: m.id || vaultSettings.models[i]?.id || generateModelId(),
      name: m.name || "",
      apiKey: m.apiKey || "",
    }));
  }
  saveToDisk(vaultSettings);
}

export function getModels(): ModelConfig[] {
  return vaultSettings.models;
}

export function getModelByName(name: string): ModelConfig | undefined {
  return vaultSettings.models.find(m => m.name.toLowerCase() === name.toLowerCase());
}

export function getGitHubToken(): string {
  return vaultSettings.github.token || process.env.GITHUB_TOKEN || "";
}

export function getGitHubOwner(): string {
  return vaultSettings.github.owner || process.env.GITHUB_OWNER || "";
}

export function getGitHubRepo(): string {
  return vaultSettings.github.repo || process.env.GITHUB_REPO || "";
}

export function getClickUpToken(): string {
  return vaultSettings.clickup.token || process.env.CLICKUP_API_TOKEN || "";
}

export function getClickUpListId(): string {
  return vaultSettings.clickup.listId || process.env.CLICKUP_LIST_ID || "";
}

export function getClickUpAssignee(): string {
  return vaultSettings.clickup.assignee || process.env.CLICKUP_ASSIGNEE || "";
}
