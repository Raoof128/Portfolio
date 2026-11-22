import { describe, expect, it } from "vitest";
import type { Locale } from "@/i18n";
import { projects } from "./data";
import { buildProjectSummaries } from "./project-summaries";
import {
  getLocalizedProject,
  getProjectDiagramCopy,
} from "./project-localization";
import { projectSlugs } from "./project-content/types";
import { projectTerms } from "./project-content/terms";

const translatedLocales: Locale[] = ["fa", "ar", "zh", "es"];
const technologyTags = new Set([
  "Windows",
  "macOS",
  "WebRTC",
  "Ed25519",
  "AGPL-3.0",
  "Python",
  "LLM",
  "MCP",
  "Node.js",
  "SSH",
  "SQLite",
  "Electron",
  "React",
  "TypeScript",
  "KMP",
  "Android",
  "iOS",
  "Next.js 16",
  "Supabase",
  "WebAuthn",
  "React 19",
  "Vite",
  "i18n / RTL",
  "Litestar",
  "C++20",
  "CMake",
  "Google Test",
  "C++17",
  "libpcap",
  "IDS",
  "eBPF",
  "Go",
  "Tauri v2",
  "Rust",
  "FFmpeg",
  "React Native",
  "Expo",
  "pgvector",
  "Gemini AI",
]);

const invariantTokens = [
  "SetWindowDisplayAffinity",
  "WDA_EXCLUDEFROMCAPTURE",
  "NSWindow.SharingType.none",
  "CGWindowListCreateImage",
  "ScreenCaptureKit",
  "getDisplayMedia()",
  "Ed25519",
  "Llama Guard 4 12B",
  "Llama-3.3-70B",
  "v2.49.0",
  "AGPL-3.0",
  "detector-v2",
  "zurvan_search",
  "zurvan_context",
  "zurvan_remember",
  "zurvan_decision_add",
  "~/.zurvan/projects.json",
  "./judge/verify_offline.sh",
  "/auth/refresh",
  "TAKEAWAY_ENCRYPTION_KEY",
  "SameSite=Strict",
  "O(1)",
  "p50/p99",
  "Market",
  "Markdown",
  "sessionStorage",
  "R@5 = 0.941",
  "citation_support = 0.978",
];

function numericValues(text: string): string[] {
  // Numeric evidence remains Western digits. Ignore letters in a11y/e2e, and
  // punctuation used for display grouping (including the Spanish decimal comma
  // and narrow no-break space); version/API fidelity is checked below.
  return [
    ...new Set(
      (
        text.match(/\b\d+(?:[., ]\d+)*(?:\/\d+(?:[., ]\d+)*)?(?: ?%|\+)?/g) ??
        []
      ).map((value) => value.replace(/[.,+%  ]/g, "")),
    ),
  ];
}

describe("Complete project localization", () => {
  it.each(["en", ...translatedLocales] as Locale[])(
    "lists Aion, SentinelSSH, Gmail MCP, FORMA and RAVAN immediately after Project Zurvan in %s",
    (locale) => {
      const slugs = buildProjectSummaries(locale).map(
        (project) => project.slug,
      );
      const zurvan = slugs.indexOf("project-zurvan");
      expect(zurvan).toBeGreaterThanOrEqual(0);
      expect(slugs.slice(zurvan + 1, zurvan + 6)).toEqual([
        "aion",
        "sentinel-ssh",
        "gmail-mcp",
        "forma",
        "ravan",
      ]);
      expect(new Set(slugs).size).toBe(Object.keys(projects).length);
    },
  );

  it.each(["en", ...translatedLocales] as Locale[])(
    "qualifies cloud processing and generated-answer claims in %s",
    (locale) => {
      const zurvan = getLocalizedProject(projects["project-zurvan"], locale);
      expect(zurvan.secure.measures[0]).toContain("OpenAI");
      expect(zurvan.secure.measures[0]).toContain("Anthropic");
      const aion = getLocalizedProject(projects.aion, locale);
      expect(aion.proof[0]).toContain("40");
      expect(aion.papers?.[0].description).toContain("0.978");
      expect(aion.papers?.[0].description).toContain("6/6");
    },
  );

  it.each(["en", ...translatedLocales] as Locale[])(
    "%s retains positive/null model outcomes and dated current evidence",
    (locale) => {
      const result = getLocalizedProject(projects["project-simurgh"], locale);
      const preview = result.description;
      for (const token of [
        "Llama-3.2-3B",
        "gpt-6-luna",
        "17/24",
        "0/24",
        "23/24",
      ])
        expect(preview).toContain(token);
      const evidence = result.proof.join(" ");
      for (const token of [
        "Wilson 95%",
        "43.6–97.0%",
        "0.0–39.0%",
        "8/8",
        "2/3",
        "5/5",
        "39",
        "5,171",
        "92",
        "138/138",
        "9/140",
        "10.5281/zenodo.21737792",
        "10.5281/zenodo.20374849",
      ])
        expect(evidence).toContain(token);
      expect(evidence).not.toContain("3,057");
      expect(result.links.doi).toBe("https://doi.org/10.5281/zenodo.21737792");
      expect(result.papers?.[0].doi).toBe("10.5281/zenodo.20374849");
    },
  );

  it("keeps an explicit complete inventory rather than silently omitting new projects", () => {
    expect([...projectSlugs].sort()).toEqual(Object.keys(projects).sort());
    for (const project of Object.values(projects)) {
      for (const tag of project.tags) {
        expect(
          technologyTags.has(tag) || Object.hasOwn(projectTerms, tag),
          tag,
        ).toBe(true);
      }
    }
  });

  it.each(translatedLocales)(
    "provides every narrative field in %s with no English fallback",
    (locale) => {
      for (const source of Object.values(projects)) {
        const result = getLocalizedProject(source, locale);
        expect(result.contentLocale).toBe(locale);
        expect(
          result.description,
          `${locale}/${source.slug}/description`,
        ).not.toBe(source.description);
        expect(
          result.fullDescription,
          `${locale}/${source.slug}/fullDescription`,
        ).not.toBe(source.fullDescription);
        expect(result.problem, `${locale}/${source.slug}/problem`).not.toBe(
          source.problem,
        );
        for (const [field, originals, translated] of [
          ["solution", source.solution, result.solution],
          ["proof", source.proof, result.proof],
          ["features", source.build.features, result.build.features],
          ["measures", source.secure.measures, result.secure.measures],
        ] as const) {
          expect(translated, `${locale}/${source.slug}/${field}`).toHaveLength(
            originals.length,
          );
          translated.forEach((value, index) => {
            expect(value.trim()).not.toBe("");
            expect(
              value,
              `${locale}/${source.slug}/${field}/${index}`,
            ).not.toBe(originals[index]);
          });
        }
        expect(result.tags).toHaveLength(source.tags.length);
        expect(result.build.stack).toHaveLength(source.build.stack.length);
        source.tags.forEach((tag, index) => {
          expect(result.tags[index]).toBe(
            technologyTags.has(tag)
              ? tag
              : projectTerms[tag][locale as Exclude<Locale, "en">],
          );
        });
      }
    },
  );

  it.each(translatedLocales)(
    "preserves evidence numbers and technical tokens in %s",
    (locale) => {
      for (const source of Object.values(projects)) {
        const result = getLocalizedProject(source, locale);
        const fieldPairs = [
          [source.description, result.description],
          [source.fullDescription, result.fullDescription],
          [source.problem, result.problem],
          ...source.solution.map((value, i) => [value, result.solution[i]]),
          ...source.proof.map((value, i) => [value, result.proof[i]]),
          ...source.build.features.map((value, i) => [
            value,
            result.build.features[i],
          ]),
          ...source.secure.measures.map((value, i) => [
            value,
            result.secure.measures[i],
          ]),
          ...source.build.stack.map((value, i) => [
            value,
            result.build.stack[i],
          ]),
          ...(source.papers ?? []).map((paper, i) => [
            paper.description ?? "",
            result.papers?.[i].description ?? "",
          ]),
        ];
        fieldPairs.forEach(([original, translated]) => {
          for (const value of numericValues(original)) {
            expect(
              numericValues(translated),
              `${locale}/${source.slug}: ${original}`,
            ).toContain(value);
          }
          for (const token of invariantTokens) {
            if (original.includes(token))
              expect(
                translated,
                `${locale}/${source.slug}: ${token}`,
              ).toContain(token);
          }
        });
      }
    },
  );

  it.each(translatedLocales)(
    "preserves original resources and publication identity in %s",
    (locale) => {
      for (const source of Object.values(projects)) {
        const original = JSON.stringify(source);
        const result = getLocalizedProject(source, locale);
        expect(result.links).toEqual(source.links);
        expect(result.citation).toBe(source.citation);
        expect(result.slug).toBe(source.slug);
        expect(result.year).toBe(source.year);
        expect(result.category).toBe(source.category);
        expect(result.papers?.length).toBe(source.papers?.length);
        source.papers?.forEach((paper, i) => {
          const translated = result.papers![i];
          for (const key of [
            "title",
            "href",
            "kind",
            "venue",
            "year",
            "doi",
          ] as const) {
            expect(translated[key]).toBe(paper[key]);
          }
          expect(translated.label).not.toBe(paper.label);
          if (paper.status) expect(translated.status).not.toBe(paper.status);
          if (paper.description)
            expect(translated.description).not.toBe(paper.description);
        });
        expect(JSON.stringify(source)).toBe(original);
      }
    },
  );

  it.each(["en", ...translatedLocales] as Locale[])(
    "ships compact active-locale summaries and diagram labels for %s",
    (locale) => {
      const summaries = buildProjectSummaries(locale);
      expect(summaries).toHaveLength(Object.keys(projects).length);
      summaries.forEach((summary) => {
        expect(summary.descriptionLocale).toBe(locale);
        expect(summary).not.toHaveProperty("proof");
      });
      const diagram = getProjectDiagramCopy(locale);
      expect(diagram.boundaries).toHaveLength(4);
      expect(diagram.stages).toHaveLength(4);
      if (locale !== "en") {
        const english = getProjectDiagramCopy("en");
        for (const [key, value] of Object.entries(diagram)) {
          if (typeof value === "string")
            expect(value).not.toBe(english[key as keyof typeof english]);
        }
      }
    },
  );

  it("preserves the original English dossier while discarding unused locale maps", () => {
    for (const source of Object.values(projects)) {
      expect(getLocalizedProject(source, "en")).toEqual({
        ...source,
        contentLocale: "en",
        titleLocale: "en",
      });
    }
  });

  it("rejects a newly added untranslated dossier instead of displaying English", () => {
    expect(() =>
      getLocalizedProject({ ...projects.aion, slug: "untranslated" }, "fa"),
    ).toThrow("Missing project translation");
  });
});
