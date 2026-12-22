import { readFileSync } from "node:fs";
import { join } from "node:path";

type Props = Record<string, string>;

export type DesignTokens = {
  colors: Props;
  rounded: Props;
  spacing: Props;
  typography: Record<string, Props>;
  components: Record<string, Props>;
};

/**
 * Reads the tokens from the DESIGN.md front matter so /design never drifts from it.
 * Handles only the shape that file uses: group > name: value, or group > name > prop: value.
 */
export function readDesignTokens(): DesignTokens {
  const source = readFileSync(join(process.cwd(), "DESIGN.md"), "utf8");
  const tokens: DesignTokens = {
    colors: {},
    rounded: {},
    spacing: {},
    typography: {},
    components: {},
  };
  let group = "";
  let name = "";

  for (const line of source.split(/^---$/m)[1].split("\n")) {
    const match = line.match(/^( *)([\w-]+):\s*(.*)$/);
    if (!match) continue;
    const [, indent, key, raw] = match;
    const value = raw.replace(/^"(.*)"$/, "$1");

    if (indent.length === 0) {
      group = key;
    } else if (group === "colors" || group === "rounded" || group === "spacing") {
      tokens[group][key] = value;
    } else if (group === "typography" || group === "components") {
      if (indent.length === 2) {
        name = key;
        tokens[group][name] = {};
      } else {
        tokens[group][name][key] = value;
      }
    }
  }
  return tokens;
}
