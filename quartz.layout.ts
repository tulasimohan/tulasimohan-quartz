import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [
    Component.PageTitle(),
    Component.Navbar(),
    Component.Darkmode(),
  ],
  afterBody: [],
  footer: Component.Footer({
    links: {
      GitHub: "https://github.com/jackyzha0/quartz",
    },
  }),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ConditionalRender({
      component: Component.ArticleTitle(),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.TagList(),
  ],
  left: [],
  right: [
    Component.DesktopOnly(
      Component.ConditionalRender({
        component: Component.TableOfContents(),
        condition: (page) => {
          const slug = page.fileData.slug || ""
          const skipTOC = ["index", "about", "publications", "research", "teaching", "digital-garden", "interests"]
          return !skipTOC.some(s => slug === s || slug.startsWith(s + "/"))
        },
      }),
    ),
    Component.ConditionalRender({
      component: Component.Backlinks(),
      condition: (page) => {
        const slug = page.fileData.slug || ""
        const skipList = ["index", "about", "publications", "research", "teaching", "digital-garden", "interests"]
        return !skipList.some(s => slug === s || slug.startsWith(s + "/"))
      },
    }),
  ],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs(), Component.ArticleTitle()],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Darkmode(),
  ],
  right: [],
}
