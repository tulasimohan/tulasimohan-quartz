import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Tulasimohan Molli",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "plausible",
    },
    locale: "en-US",
    baseUrl: "tulasimohan.github.io",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "local",
      cdnCaching: true,
      typography: {
        header: "heliotrope_3",
        body: "heliotrope_3",
        code: "IBM Plex Mono",
      },
      colors: {
        lightMode: {
          light: "#ffffff",
          lightgray: "#f4f4f5",
          gray: "#d4d4d8",
          darkgray: "#4e4e4e",
          dark: "#212529",
          secondary: "#2B2B88", // Cosmic Cobalt
          tertiary: "#5CCAE8",  // Sky Blue
          highlight: "rgba(92, 202, 232, 0.1)",
          textHighlight: "rgba(183, 138, 45, 0.2)", // Gold tinted
        },
        darkMode: {
          light: "#1e1e24", // Elegant Dark Grey
          lightgray: "#27272a",
          gray: "#52525b",
          darkgray: "#d4d4d8",
          dark: "#f8f9fa",
          secondary: "#5CCAE8", // Sky Blue (more contrast)
          tertiary: "#B78A2D",  // Gold
          highlight: "rgba(92, 202, 232, 0.1)",
          textHighlight: "rgba(255, 226, 117, 0.2)", // Shandy tinted
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: true }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      // Plugin.CustomOgImages(),
    ],
  },
}

export default config
