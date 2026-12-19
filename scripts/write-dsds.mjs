#!/usr/bin/env node
/**
 * Write the DSDS 0.25.1 documents for Cockpit, Utopia, and Normie.
 * Documentation only — token values stay in /tokens.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function dump(value, indent = 0) {
  const pad = "  ".repeat(indent);
  if (value === null || value === undefined) return "null";
  if (typeof value === "string") {
    if (
      value === "" ||
      /[:#\n{}[\],]|^\s|\s$|^[-?&*!|>'"%@`]|^(true|false|null|yes|no)$/i.test(value) ||
      value.includes(": ")
    ) {
      return JSON.stringify(value);
    }
    return value;
  }
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    return value
      .map((item) => {
        if (item !== null && typeof item === "object") {
          const inner = dump(item, indent + 1);
          return `${pad}- ${inner.replace(/^\s+/, "")}`;
        }
        return `${pad}- ${dump(item, 0)}`;
      })
      .join("\n");
  }
  const keys = Object.keys(value);
  if (keys.length === 0) return "{}";
  return keys
    .map((key) => {
      const child = value[key];
      if (child !== null && typeof child === "object") {
        const rendered = dump(child, indent + 1);
        if (rendered === "[]" || rendered === "{}") return `${pad}${key}: ${rendered}`;
        return `${pad}${key}:\n${rendered}`;
      }
      return `${pad}${key}: ${dump(child, 0)}`;
    })
    .join("\n");
}

function writeDoc(rel, doc) {
  const path = join(root, rel);
  mkdirSync(dirname(path), { recursive: true });
  const body = dump({
    $schema: "https://designsystemdocspec.org/v0.25.1/dsds.bundled.yaml",
    schemaVersion: "0.25.1",
    ...doc,
  });
  writeFileSync(path, `${body}\n`);
}

function guide(level, statement, extra = {}) {
  return { level, statement, ...extra };
}

function manual(note) {
  return [{ kind: "manual", note }];
}

const systems = {
  cockpit: {
    name: "Cockpit",
    description:
      "Dense HUD and instrument UI for web apps. Pure black canvas, radius 0, Terminus, and saturated color reserved for data and status.",
    defaultTheme: "dark",
    themes: ["dark"],
    fonts: "Terminus for UI and data. Instrument Serif is reserved and unused in default UI.",
    components: [
      {
        id: "button",
        name: "Button",
        description: "A sharp control that triggers an action. Labels are uppercase Terminus.",
        source: "../../registry/cockpit/ui/button.tsx",
        uses: ["color.primary", "typography.button", "radius.none"],
        variants: [
          ["default", "Hairline border on black with ink label."],
          ["primary", "White fill and black label. The quiet primary action."],
          ["secondary", "Transparent fill with a hairline border."],
          ["ghost", "No border. Secondary ink that brightens on hover."],
          ["destructive", "Error ink on black; fills with error color on hover."],
          ["outline", "Hairline outline, same role as secondary."],
        ],
        sizes: [
          ["sm", "24px tall."],
          ["default", "28px tall."],
          ["lg", "32px tall."],
          ["icon", "Square 28px icon button."],
        ],
        when: [
          guide("should", "Use primary for the one confirming action on a surface.", { checks: manual("Count primary buttons on the surface.") }),
          guide("should-not", "Use a button for navigation. A text link is the Cockpit pattern for moving between views."),
        ],
        how: [
          guide("must", "Keep corners at radius 0.", { checks: manual("Inspect computed border-radius.") }),
          guide("must", "Set the label in Terminus, uppercase, with button tracking.", { checks: manual("Check font-family and text-transform.") }),
          guide("must-not", "Fill a button with a data or status hue for wayfinding.", { checks: manual("Confirm chrome stays white, black, or hairline.") }),
          guide("should", "Prefer type over an icon. If a mark is required, use a Terminus Unicode glyph."),
        ],
        combos: [
          {
            subject: "variant.primary",
            level: "must",
            items: ["{color.primary}", "{color.onPrimary}"],
            note: "Primary is white fill with black ink.",
          },
          {
            subject: "variant.primary",
            level: "must-not",
            items: ["{color.data.1}", "{color.data.2}", "{color.warning}"],
            note: "Saturated hues are not button fills.",
          },
        ],
      },
      {
        id: "input",
        name: "Input",
        description: "A dense single-line field with a black fill, mono type, and a hairline border.",
        source: "../../registry/cockpit/ui/input.tsx",
        uses: ["color.canvas", "color.border", "color.focus", "typography.code"],
        variants: [],
        sizes: [],
        when: [guide("should", "Use for short values in forms, filters, and inspectors.")],
        how: [
          guide("must", "Keep the field fill pure black and the focus ring white.", { checks: manual("Focus the field and check the ring.") }),
          guide("must-not", "Round the field or add a gray fill.", { checks: manual("Check radius and background.") }),
        ],
      },
      {
        id: "card",
        name: "Card",
        description: "A content group on the black canvas. Prefer spacing over a default border cage.",
        source: "../../registry/cockpit/ui/card.tsx",
        uses: ["color.canvas", "color.ink", "space.lg"],
        variants: [],
        sizes: [],
        when: [guide("should", "Use when a group needs a shared heading or actions, not as decoration around every block.")],
        how: [
          guide("must-not", "Add a gray panel fill, drop shadow, or rounded corner.", { checks: manual("Check fill, shadow, and radius.") }),
          guide("should", "Use a hairline only when the control truly needs an edge."),
        ],
      },
      {
        id: "chart",
        name: "Chart",
        description: "Instrument visualization frame and series helpers on the pure-black canvas.",
        source: "../../registry/cockpit/ui/chart.tsx",
        uses: ["color.data.1", "color.border"],
        variants: [],
        sizes: [],
        when: [guide("should", "Use for instrument readouts: series, meters, bars, and heat.")],
        how: [
          guide("must", "Draw marks as squares, never circles.", { checks: manual("Inspect mark geometry.") }),
          guide("must", "Give every thick filled mark a dim series fill near 40% and a full-chroma outline.", {
            checks: manual("Check bars, meters, heat cells, and legend squares."),
          }),
          guide("must-not", "Paint a thick mark as a solid neon slab.", { checks: manual("Look for solid fills without an outline.") }),
          guide("should", "Keep series strokes near 0.85px."),
        ],
        combos: [
          {
            subject: "{color.data.1}",
            level: "must-not",
            items: ["button", "color.primary"],
            note: "Series color stays in charts and status, not chrome.",
          },
        ],
      },
    ],
    principles: [
      "Keep every background pure black.",
      "Lead with type and whitespace. Hairlines only when structure needs them.",
      "Keep saturated color in data and status.",
    ],
    dont: [
      "Do not add gray fills, soft elevation, or gradient backgrounds.",
      "Do not round corners.",
      "Do not use Lucide, Phosphor, or SVG pictograms for chrome.",
    ],
    colorRules: [
      guide("must", "Use #000000 for page, card, panel, and popover surfaces.", { checks: manual("Sample computed backgrounds.") }),
      guide("must-not", "Use gray fills or gradient backgrounds.", { checks: manual("Scan surfaces for non-black fills.") }),
      guide("must", "Keep data hues on charts and status, not on navigation.", { checks: manual("Review chrome for series colors.") }),
    ],
    typeRules: [
      guide("must", "Set default UI type in Terminus.", { checks: manual("Check the computed font stack.") }),
      guide("must-not", "Use Instrument Serif in default UI.", { checks: manual("Search UI for the serif stack.") }),
      guide("should", "Use uppercase and wide tracking only for sparse instrument labels and buttons."),
    ],
    spaceRules: [
      guide("should", "Use the 2px instrument scale. Density is intentional."),
      guide("must-not", "Separate regions with gray surface steps.", { checks: manual("Look for elevated gray panels.") }),
    ],
  },
  utopia: {
    name: "Utopia",
    description:
      "Scholastic, Tufte-influenced UI for reading and data. Cream paper, serif body, margin notes, and gray-first charts.",
    defaultTheme: "light",
    themes: ["light", "dark"],
    fonts: "Source Serif 4 stack for prose and titles. Sans only for small chrome and ticks.",
    components: [
      {
        id: "button",
        name: "Button",
        description: "A quiet action. Primary is an ink fill; other actions are outline or underlined text.",
        source: "../../registry/utopia/ui/button.tsx",
        uses: ["color.primary", "color.canvas", "radius.none"],
        variants: [
          ["default", "Ink fill with paper-colored label."],
          ["outline", "Hairline border on paper."],
          ["ghost", "Text action that underlines on hover."],
          ["destructive", "Highlight fill, used sparingly."],
        ],
        sizes: [
          ["sm", "Compact."],
          ["default", "Default control height."],
          ["lg", "Slightly taller."],
        ],
        when: [
          guide("should", "Use a button for an action on the current page."),
          guide("should-not", "Use a neon or marketing call to action."),
        ],
        how: [
          guide("must", "Keep corners sharp.", { checks: manual("Check border-radius.") }),
          guide("must-not", "Use pure white or pure black as the canvas behind the control.", {
            checks: manual("Confirm the surrounding canvas is cream or #151515."),
          }),
        ],
      },
      {
        id: "input",
        name: "Input",
        description: "A plain field with a hairline rule, sitting on the paper canvas.",
        source: "../../registry/utopia/ui/input.tsx",
        uses: ["color.canvas", "color.border", "color.ink"],
        variants: [],
        sizes: [],
        when: [guide("should", "Use for titles, citations, and short notes.")],
        how: [
          guide("must", "Keep the border a hairline and the corners sharp.", { checks: manual("Inspect the field chrome.") }),
          guide("should", "Pair the field with a serif label when the surrounding surface is prose."),
        ],
      },
      {
        id: "card",
        name: "Card",
        description: "A quiet grouping on paper. Whitespace does more work than a box.",
        source: "../../registry/utopia/ui/card.tsx",
        uses: ["color.canvas", "color.border"],
        variants: [],
        sizes: [],
        when: [guide("should", "Use when notes or a figure need a light boundary.")],
        how: [
          guide("must-not", "Turn the card into a rounded marketing panel.", { checks: manual("Check radius and shadow.") }),
          guide("should", "Prefer a single hairline over nested boxes."),
        ],
      },
      {
        id: "margin-note",
        name: "Margin note",
        description: "A sidenote in the margin column. First-class layout, not a tooltip.",
        source: "../../registry/utopia/ui/margin-note.tsx",
        uses: ["color.mute", "font.serif"],
        variants: [],
        sizes: [],
        when: [
          guide("should", "Use for citations, asides, and figure notes beside the measure."),
          guide("should-not", "Hide essential meaning in a hover-only tooltip when a margin note would stay visible."),
        ],
        how: [
          guide("must", "Keep the note in the margin column beside the prose measure.", {
            checks: manual("Check that the note is not a floating card."),
          }),
          guide("should", "Set the note in the serif face at a quieter ink."),
        ],
      },
    ],
    principles: [
      "Use cream paper #fffff8, never pure white.",
      "Set narrative in the serif stack. Keep sans for small chrome.",
      "Prefer gray-first charts, direct labels, and margin notes.",
    ],
    dont: [
      "Do not use pure white or pure black canvases.",
      "Do not add rounded marketing cards or decorative ornaments.",
      "Do not default to pie charts, dual axes, or chartjunk.",
    ],
    colorRules: [
      guide("must", "Use #fffff8 for the light canvas and #151515 for the dark canvas.", { checks: manual("Sample the page background.") }),
      guide("must-not", "Use pure #ffffff or #000000 as the canvas.", { checks: manual("Check canvas hex values.") }),
      guide("should", "Keep the default chart series gray. Use one highlight sparingly."),
    ],
    typeRules: [
      guide("must", "Set body, titles, and data labels in the serif stack.", { checks: manual("Check prose font-family.") }),
      guide("should", "Keep titles at weight 400. Italic is allowed on h2 and h3."),
      guide("should-not", "Set long prose in the sans chrome face."),
    ],
    spaceRules: [
      guide("should", "Keep prose near a readable measure and put notes in the margin column."),
      guide("should", "Prefer whitespace over boxes. Use one hairline when structure needs it."),
    ],
  },
  normie: {
    name: "Normie",
    description:
      "Default product UI on shadcn preset buFzo9A: Lyra, Neutral, Geist, radius 0, Phosphor, plus an additive Geist craft layer.",
    defaultTheme: "light",
    themes: ["light", "dark"],
    fonts: "Geist for UI and headings. Geist Mono only for code and technical eyebrows.",
    components: [
      {
        id: "button",
        name: "Button",
        description: "A Lyra button. Primary is near-black in light theme and near-white in dark theme.",
        source: "../../registry/normie/ui/button.tsx",
        uses: ["color.primary", "color.onPrimary", "radius.none", "font.sans"],
        variants: [
          ["default", "Primary fill. The main action."],
          ["secondary", "Quiet filled alternative."],
          ["outline", "Bordered alternative."],
          ["ghost", "Low-emphasis action."],
          ["destructive", "Destructive action using the theme destructive color."],
          ["link", "Text action. Link blue is for meaning, and this variant stays on the primary ink."],
        ],
        sizes: [
          ["xs", "Extra compact."],
          ["sm", "Compact."],
          ["default", "Default Lyra height."],
          ["lg", "Slightly taller."],
          ["icon", "Square icon button."],
        ],
        when: [
          guide("should", "Use default for the main action on a form or settings surface."),
          guide("should-not", "Promote link blue to the primary button fill."),
        ],
        how: [
          guide("must", "Keep radius 0 and the Neutral preset colors.", { checks: manual("Check radius and primary color.") }),
          guide("must-not", "Use soft marketing pills or a mesh gradient as button chrome.", {
            checks: manual("Look for rounded-full or gradient fills."),
          }),
          guide("should", "Use Phosphor only when an icon is needed."),
        ],
        combos: [
          {
            subject: "variant.default",
            level: "must-not",
            items: ["{color.link}"],
            note: "Link blue is meaning color, not the primary CTA.",
          },
        ],
      },
      {
        id: "input",
        name: "Input",
        description: "A Neutral field with a hairline border and sharp corners.",
        source: "../../registry/normie/ui/input.tsx",
        uses: ["color.canvas", "color.border", "color.ink"],
        variants: [],
        sizes: [],
        when: [guide("should", "Use in settings, auth, and ordinary product forms.")],
        how: [
          guide("must", "Keep the field on the preset Neutral tokens and radius 0.", { checks: manual("Inspect the field.") }),
          guide("should", "Show errors with the error meaning color, not by recoloring the whole form."),
        ],
      },
      {
        id: "card",
        name: "Card",
        description: "A flat Lyra surface with a hairline border. Default cards stay unelevated.",
        source: "../../registry/normie/ui/card.tsx",
        uses: ["color.canvas", "color.border", "space.md"],
        variants: [],
        sizes: [],
        when: [guide("should", "Use for settings groups, summaries, and dashboard panels.")],
        how: [
          guide("must", "Keep the card sharp and on Neutral surfaces.", { checks: manual("Check radius and background.") }),
          guide("should-not", "Add a stacked shadow to a default card. Reserve elevation for overlays."),
        ],
      },
      {
        id: "badge",
        name: "Badge",
        description: "A compact label for status or metadata. Sharp, quiet, and not a marketing pill.",
        source: "../../registry/normie/ui/badge.tsx",
        uses: ["color.border", "font.sans", "radius.none"],
        variants: [],
        sizes: [],
        when: [guide("should", "Use for short status such as a preset name or a count.")],
        how: [
          guide("must-not", "Use a 100px pill radius.", { checks: manual("Check badge radius.") }),
          guide("should", "Keep badge color neutral unless the badge itself is a status."),
        ],
      },
    ],
    principles: [
      "Stay on preset buFzo9A: Lyra, Neutral, Geist, radius 0, Phosphor.",
      "Let ink carry the primary action. Use hue only for links and status.",
      "Use the 4px spacing grid and the Geist type scale without restyling the preset.",
    ],
    dont: [
      "Do not introduce soft radius, marketing pills, or mesh as UI chrome.",
      "Do not make link blue the primary color.",
      "Do not borrow Cockpit neons or Utopia cream and serif.",
    ],
    colorRules: [
      guide("must", "Keep UI chrome on the preset Neutral oklch tokens.", { checks: manual("Compare theme variables to the preset.") }),
      guide("must-not", "Replace Neutral tokens with hex marketing colors.", { checks: manual("Check --primary and --background.") }),
      guide("must", "Use link, warning, and error hues only for meaning.", { checks: manual("Confirm chrome is not link-blue.") }),
    ],
    typeRules: [
      guide("must", "Use Geist for UI and headings. Use Geist Mono only for code and technical eyebrows.", {
        checks: manual("Check font-family on body and eyebrows."),
      }),
      guide("must-not", "Use a weight above 600.", { checks: manual("Scan font-weight.") }),
      guide("should", "Keep negative tracking on display sizes."),
    ],
    spaceRules: [
      guide("should", "Use the 4px spacing steps from space tokens."),
      guide("should", "Prefer hairline borders over heavy shadows on default cards."),
    ],
  },
};

function tokenEntry(id, name, description, tokenType, source, guidelines, combos) {
  const entry = {
    id,
    kind: "token",
    name,
    description,
    tokenType,
    source,
    sections: [
      {
        kind: "guidelines",
        for: "all",
        title: "How to use",
        items: guidelines,
      },
    ],
  };
  if (combos) entry.combos = combos;
  return entry;
}

for (const [id, sys] of Object.entries(systems)) {
  const tokenBase = `../../tokens/${id}`;
  const componentFiles = sys.components.map((c) => `./${id}/${c.id}.dsds.yaml`);
  const foundationFiles = ["color", "typography", "spacing", "narrative"].map((f) => `./${id}/${f}.dsds.yaml`);
  const themeFiles = sys.themes.map((theme) => `./${id}/theme-${theme}.dsds.yaml`);

  writeDoc(`dsds/${id}.dsds.yaml`, {
    name: sys.name,
    entries: [
      {
        id: `${id}-system`,
        kind: "system",
        name: sys.name,
        description: sys.description,
        metadata: {
          version: "0.1.0",
          platforms: ["react"],
        },
        sections: [
          {
            kind: "section",
            for: "all",
            title: "Principles",
            freeform: sys.principles.map((body, i) => ({ title: `Principle ${i + 1}`, body })),
          },
          {
            kind: "guidelines",
            for: "all",
            title: "System rules",
            items: [
              ...sys.principles.map((statement) => guide("should", statement)),
              ...sys.dont.map((statement) =>
                guide("must-not", statement, {
                  checks: manual("Review the surface against this rule."),
                }),
              ),
            ],
          },
        ],
        refs: [...foundationFiles, ...themeFiles, ...componentFiles].map((href) => ({ href, rel: "file" })),
      },
    ],
    refs: [...foundationFiles, ...themeFiles, ...componentFiles].map((href) => ({ href, rel: "file" })),
  });

  writeDoc(`dsds/${id}/color.dsds.yaml`, {
    name: sys.name,
    entries: [
      {
        id: `${id}-color`,
        kind: "entry",
        name: "Color",
        description: `Color roles for ${sys.name}. Values live in the DTCG files; this entry holds the usage rules.`,
        sections: [
          {
            kind: "guidelines",
            for: "all",
            title: "Color rules",
            items: sys.colorRules,
          },
          {
            kind: "definitions",
            for: "all",
            title: "Roles",
            context: "terms",
            items: [
              { term: "canvas", definition: "The page surface." },
              { term: "ink", definition: "Primary text on the canvas." },
              { term: "primary", definition: "The main action color." },
            ],
          },
        ],
        refs: [
          { href: `${tokenBase}/semantic.tokens.json`, rel: "source" },
          { href: `${tokenBase}/primitives.tokens.json`, rel: "source" },
        ],
      },
      tokenEntry(
        "color.primary",
        "Primary",
        "Main action color. The value is in the semantic DTCG file.",
        "color",
        `${tokenBase}/semantic.tokens.json#/color/primary`,
        [guide("must", "Use primary for the main action, not for decoration.", { checks: manual("Find primary fills outside actions.") })],
        id === "normie"
          ? [
              {
                subject: "{color.primary}",
                level: "must-not",
                items: ["{color.link}"],
                note: "Link blue must not replace the Neutral primary.",
              },
            ]
          : id === "cockpit"
            ? [
                {
                  subject: "{color.primary}",
                  level: "must-not",
                  items: ["{color.data.1}", "{color.data.5}"],
                  note: "Primary chrome stays white.",
                },
              ]
            : undefined,
      ),
      tokenEntry(
        "color.canvas",
        "Canvas",
        "Page surface color.",
        "color",
        `${tokenBase}/semantic.tokens.json#/color/canvas`,
        sys.colorRules.slice(0, 1),
      ),
    ],
  });

  writeDoc(`dsds/${id}/typography.dsds.yaml`, {
    name: sys.name,
    entries: [
      {
        id: `${id}-typography`,
        kind: "entry",
        name: "Typography",
        description: sys.fonts,
        sections: [
          {
            kind: "guidelines",
            for: "all",
            title: "Type rules",
            items: sys.typeRules,
          },
        ],
        refs: [{ href: `${tokenBase}/semantic.tokens.json`, rel: "source" }],
      },
      tokenEntry(
        "font.sans",
        "Sans",
        "UI sans family. The stack is in the DTCG file.",
        "fontFamily",
        `${tokenBase}/semantic.tokens.json#/font/sans`,
        sys.typeRules.slice(0, 1),
      ),
    ],
  });

  writeDoc(`dsds/${id}/spacing.dsds.yaml`, {
    name: sys.name,
    entries: [
      {
        id: `${id}-spacing`,
        kind: "entry",
        name: "Spacing",
        description: `Spacing scale for ${sys.name}.`,
        sections: [
          {
            kind: "guidelines",
            for: "all",
            title: "Spacing rules",
            items: sys.spaceRules,
          },
        ],
        refs: [{ href: `${tokenBase}/semantic.tokens.json`, rel: "source" }],
      },
      tokenEntry(
        "space.md",
        "Space md",
        "Default medium gap.",
        "dimension",
        `${tokenBase}/semantic.tokens.json#/space/md`,
        [guide("should", "Use space.md for ordinary gaps between related controls.")],
      ),
      tokenEntry(
        "radius.none",
        "Radius none",
        "Corner radius. Every system in this repo uses 0.",
        "dimension",
        `${tokenBase}/semantic.tokens.json#/radius/none`,
        [guide("must", "Keep corners at 0.", { checks: manual("Check border-radius.") })],
      ),
      tokenEntry(
        "shadow.none",
        "Shadow none",
        "Default elevation. These systems do not use drop shadows for ordinary surfaces.",
        "shadow",
        `${tokenBase}/semantic.tokens.json#/shadow/none`,
        [guide("should-not", "Add a drop shadow to separate ordinary surfaces.")],
      ),
    ],
  });

  for (const theme of sys.themes) {
    writeDoc(`dsds/${id}/theme-${theme}.dsds.yaml`, {
      name: sys.name,
      entries: [
        {
          id: `${id}-theme-${theme}`,
          kind: "theme",
          name: `${sys.name} ${theme}`,
          description: `${theme} theme overrides for ${sys.name}. Token values live in the DTCG theme file.`,
          colorScheme: theme,
          source: `${tokenBase}/themes/${theme}.tokens.json`,
          sections: [
            {
              kind: "guidelines",
              for: "all",
              items: [
                guide("must", `Apply the ${theme} token overrides as a set. Do not mix roles from another theme.`, {
                  checks: manual("Confirm canvas and ink come from the same theme file."),
                }),
              ],
            },
          ],
        },
      ],
    });
  }

  for (const component of sys.components) {
    const traits = [];
    if (component.variants.length) {
      traits.push({
        id: "variant",
        name: "Variant",
        traitType: "variant",
        kind: "enum",
        description: "Visual role of the control.",
        values: component.variants.map(([vid, description]) => ({ id: vid, description })),
      });
    }
    if (component.sizes.length) {
      traits.push({
        id: "size",
        name: "Size",
        traitType: "variant",
        kind: "enum",
        description: "Control size.",
        values: component.sizes.map(([vid, description]) => ({ id: vid, description })),
      });
    }
    const entry = {
      id: component.id,
      kind: "component",
      name: component.name,
      description: component.description,
      source: component.source,
      uses: component.uses.map((to) => ({ to })),
      sections: [
        {
          kind: "guidelines",
          for: "all",
          framing: "when-to-use",
          title: "When to use",
          items: component.when,
        },
        {
          kind: "guidelines",
          for: "all",
          framing: "how-to-use",
          title: "How to use",
          items: component.how,
        },
        {
          kind: "examples",
          for: "human",
          title: "Examples",
          items: [
            {
              title: `${component.name} in the live gallery`,
              description: `See the ${sys.name} gallery for the current ${component.name} treatment. The gallery keeps the system aesthetic; this document does not restyle it.`,
              ref: { href: component.source, rel: "source" },
            },
          ],
        },
      ],
    };
    if (traits.length) entry.traits = traits;
    if (component.combos) entry.combos = component.combos;
    writeDoc(`dsds/${id}/${component.id}.dsds.yaml`, {
      name: sys.name,
      entries: [entry],
    });
  }
}

writeFileSync(
  join(root, "dsds/catalog.json"),
  `${JSON.stringify(
    {
      spec: "DSDS 0.25.1",
      systems: Object.keys(systems).map((id) => ({
        id,
        document: `${id}.dsds.yaml`,
        tokens: `../tokens/${id}`,
        defaultTheme: systems[id].defaultTheme,
      })),
    },
    null,
    2,
  )}\n`,
);

console.log("Wrote DSDS documents.");
