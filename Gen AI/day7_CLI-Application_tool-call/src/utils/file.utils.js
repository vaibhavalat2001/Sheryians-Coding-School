import fs from "fs/promises";
import { CONFIG_DIR, HOME_DIR } from "./constant.js";
import path from "path";
import axios from "axios";

export async function getSettingsFile() {
  try {
    await fs.access(CONFIG_DIR);
  } catch (error) {
    await fs.mkdir(CONFIG_DIR, { recursive: true });
  }
  const settingsFilePath = path.join(CONFIG_DIR, "setting.json");

  try {
    await fs.access(settingsFilePath);
    const content = await fs.readFile(settingsFilePath, "utf-8");
    return JSON.parse(content);
  } catch (error) {
    await fs.writeFile(settingsFilePath, JSON.stringify({}));
    return {};
  }
}

export async function saveApiKey(apiKey) {
  const settingsContent = await getSettingsFile();

  const settingsFilePath = path.join(CONFIG_DIR, "setting.json");

  await fs.writeFile(
    settingsFilePath,
    JSON.stringify({
      ...settingsContent,
      apiKey,
    }),
  );
}

export async function getApiKey() {
  const setting = await getSettingsFile();

  const apiKey = setting.apiKey || null;

  if (!apiKey) {
    return {
      error: "Api key not found in setting file",
    };
  }

  try {
    const response = await axios.get("https://api.groq.com/openai/v1/models", {
      headers: {
        Authorization: `Bearer ${apiKey}`,
      },
    });

    return {
      apiKey,
    };
  } catch (error) {
    return {
      error: "invalid or expired api key",
    };
  }
}
