#!/usr/bin/env python3
"""Generate AxlDrone Strapi CMS User Manual (DOCX)."""

from __future__ import annotations

from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Inches, Pt, RGBColor

DOCS_DIR = Path(__file__).resolve().parent
IMAGES = DOCS_DIR / "images"
OUTPUT = DOCS_DIR / "AxlDrone-CMS-User-Manual.docx"


def set_doc_defaults(doc: Document) -> None:
    style = doc.styles["Normal"]
    style.font.name = "Calibri"
    style.font.size = Pt(11)


def add_title_page(doc: Document) -> None:
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = p.add_run("AxlDrone CMS\nContent Manager User Manual")
    run.bold = True
    run.font.size = Pt(28)
    run.font.color.rgb = RGBColor(0x1A, 0x1A, 0x1A)

    sub = doc.add_paragraph()
    sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = sub.add_run("For content editors and marketing teams")
    r.font.size = Pt(14)
    r.font.color.rgb = RGBColor(0x55, 0x55, 0x55)

    doc.add_paragraph()
    meta = doc.add_paragraph()
    meta.alignment = WD_ALIGN_PARAGRAPH.CENTER
    m = meta.add_run("Strapi 5 Content Manager\naxldrone.com website")
    m.font.size = Pt(12)

    doc.add_page_break()


def add_toc(doc: Document) -> None:
    doc.add_heading("Table of Contents", level=1)
    sections = [
        "1. Getting Started",
        "2. Logging In to Strapi",
        "3. Content Manager Overview",
        "4. Publishing Workflow",
        "5. Global Settings (Site-wide)",
        "6. Header Menu and Footer",
        "7. Media Library",
        "8. SEO on Every Page",
        "9. Homepage",
        "10. Products",
        "11. Component Pages",
        "12. Partner Pages",
        "13. Industry Pages",
        "14. Software Pages",
        "15. About Pages",
        "16. Generic Pages",
        "17. News and Blog",
        "18. Case Studies",
        "19. Careers",
        "20. Team Page",
        "21. Support and Downloads",
        "22. Contact Page",
        "23. Rent a Drone",
        "24. Form Submissions and Exports",
        "25. Quick Reference",
    ]
    for item in sections:
        doc.add_paragraph(item, style="List Number")
    doc.add_page_break()


def add_image(doc: Document, filename: str, caption: str, width: float = 5.8) -> None:
    path = IMAGES / filename
    if path.exists():
        doc.add_picture(str(path), width=Inches(width))
        cap = doc.add_paragraph(caption)
        cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
        cap.runs[0].italic = True
        cap.runs[0].font.size = Pt(9)
        cap.runs[0].font.color.rgb = RGBColor(0x66, 0x66, 0x66)
    else:
        doc.add_paragraph(f"[Image: {caption}]")


def bullet(doc: Document, text: str) -> None:
    doc.add_paragraph(text, style="List Bullet")


def numbered(doc: Document, text: str) -> None:
    doc.add_paragraph(text, style="List Number")


def note(doc: Document, text: str) -> None:
    p = doc.add_paragraph()
    r = p.add_run("Note: ")
    r.bold = True
    p.add_run(text)


def warning(doc: Document, text: str) -> None:
    p = doc.add_paragraph()
    r = p.add_run("Important: ")
    r.bold = True
    r.font.color.rgb = RGBColor(0xC0, 0x39, 0x2B)
    p.add_run(text)


def build_manual() -> None:
    doc = Document()
    set_doc_defaults(doc)
    add_title_page(doc)
    add_toc(doc)

    # 1. Getting Started
    doc.add_heading("1. Getting Started", level=1)
    doc.add_paragraph(
        "This manual explains how to manage the axldrone.com website using the Strapi "
        "Content Manager. You do not need to create fields or change the CMS structure - "
        "only edit content, upload media, and publish pages."
    )
    doc.add_heading("What you can manage", level=2)
    bullet(doc, "Site-wide header, footer, logos, newsletter, and WhatsApp button (Global)")
    bullet(doc, "Individual pages: Home, Products, News, Blog, Careers, Support, and more")
    bullet(doc, "Navigation menus and footer link columns")
    bullet(doc, "Images, videos, brochures, and downloadable files (Media Library)")
    bullet(doc, "View and export contact form submissions")
    doc.add_heading("Two types of content", level=2)
    bullet(doc, "Single types - one entry only (e.g. Home, Global, Contact). Open the entry, edit, save.")
    bullet(doc, "Collection types - many entries (e.g. Products, News Detail). Create new entries or edit existing ones.")
    doc.add_page_break()

    # 2. Login
    doc.add_heading("2. Logging In to Strapi", level=1)
    numbered(doc, "Open your browser and go to your CMS URL followed by /admin")
    numbered(doc, "Example: https://api-axldrone.acodez.ca/admin (use the URL provided by your team)")
    numbered(doc, "Enter your email and password")
    numbered(doc, "Click Sign in")
    add_image(doc, "strapi-login.png", "Figure 1 - Strapi admin login screen")
    note(
        doc,
        "Admin accounts are created by your site administrator under Settings > Administration panel > Users. "
        "If you forgot your password, use Forgot your password on the login page.",
    )
    doc.add_page_break()

    # 3. Content Manager
    doc.add_heading("3. Content Manager Overview", level=1)
    doc.add_paragraph(
        "After login, click Content Manager in the left sidebar. This is where all website content lives."
    )
    add_image(doc, "content-manager-sidebar.png", "Figure 2 - Content Manager sidebar")
    doc.add_heading("Single types (one entry each)", level=2)
    for name in [
        "Global - site name, header, footer, favicon, newsletter",
        "Home - homepage",
        "Contact - contact page and notification email",
        "Career - careers landing page",
        "Team - leadership page",
        "Support - support hub",
        "Rent a Drone - rental services page",
        "News listing - /news/ index",
        "Blog listing - /blog/ index",
        "Case study - /case-studies/ index",
    ]:
        bullet(doc, name)
    doc.add_heading("Collection types (many entries)", level=2)
    for name in [
        "Products - /products/{slug}/",
        "Component pages - /component/{slug}/",
        "Partner - /{slug}/ (top-level partner pages)",
        "Industry - industry solution pages",
        "About - /about/{slug}/",
        "Software - software product pages",
        "Pages - generic CMS pages at /{slug}/",
        "News Detail, Blog Detail, Case Study Detail - article pages",
        "Career Job - individual job postings",
        "Contact Inquiry, Request Quote Inquiry, Support Download Inquiry, Career Application - form submissions (read-only)",
    ]:
        bullet(doc, name)
    doc.add_page_break()

    # 4. Publishing
    doc.add_heading("4. Publishing Workflow", level=1)
    doc.add_paragraph("Most pages use Draft and Publish. Visitors only see published content.")
    numbered(doc, "Open a content type and select an entry (or create a new one)")
    numbered(doc, "Fill in or update fields and blocks")
    numbered(doc, "Click Save")
    numbered(doc, "Click Publish (top right) when the content is ready for the live site")
    numbered(doc, "To hide content again, use Unpublish")
    warning(doc, "Global settings save immediately and do not use Publish.")
    note(doc, "The live site may take up to 60 seconds to show changes after publishing.")
    doc.add_page_break()

    # 5. Global
    doc.add_heading("5. Global Settings (Site-wide)", level=1)
    doc.add_paragraph("Path: Content Manager > Single types > Global")
    doc.add_heading("Basic site info", level=2)
    bullet(doc, "Site Name - used in browser title and metadata")
    bullet(doc, "Site Description - short site description")
    bullet(doc, "Favicon - small icon in browser tabs")
    bullet(doc, "Default SEO - fallback SEO when a page has none")
    doc.add_heading("Header", level=2)
    bullet(doc, "Header Logo - brand image in the top navigation")
    bullet(doc, "Header Menu - main navigation (see Section 6)")
    bullet(doc, "Header Utility Buttons - CTA buttons in the header (e.g. Shop, Contact)")
    doc.add_heading("Footer", level=2)
    bullet(doc, "Footer Logo - image above footer columns")
    bullet(doc, "Footer Columns - link groups (see Section 6)")
    bullet(doc, "Footer Middle - GeM seller ID, award badges, newsletter labels")
    bullet(doc, "Footer Bottom - copyright, legal links, social icons")
    doc.add_heading("Other global fields", level=2)
    bullet(doc, "WhatsApp Number - digits only with country code (e.g. 919497717654)")
    bullet(doc, "Mailchimp Subscribe URL - footer newsletter form action URL from Mailchimp")
    note(
        doc,
        "For Mailchimp: Audience > Signup forms > Embedded forms > copy the form action URL. "
        "Paste the full URL or embed HTML - both work.",
    )
    doc.add_page_break()

    # 6. Menu
    doc.add_heading("6. Header Menu and Footer", level=1)
    doc.add_heading("Adding a header menu item", level=2)
    numbered(doc, "Open Global > Header Menu")
    numbered(doc, "Click Add an entry to Header Menu")
    numbered(doc, "Label - text shown in the navigation bar")
    numbered(doc, "Menu Type - choose one:")
    bullet(doc, "Simple link - single page link; set URL (e.g. /about/)")
    bullet(doc, "Dropdown - add Children sub-links")
    bullet(doc, "Mega products - large Products panel with teasers and link columns")
    bullet(doc, "Mega industries - Industries panel with columns and case study cards")
    numbered(doc, "Open in new tab - enable if the link should open externally")
    numbered(doc, "Save Global")
    doc.add_heading("Footer columns", level=2)
    numbered(doc, "Open Global > Footer Columns")
    numbered(doc, "Add a column with Heading (e.g. DRONES, SOFTWARE)")
    numbered(doc, "Column Index (1-5) controls which layout column it appears in")
    numbered(doc, "Add Links under each column: Label + URL")
    numbered(doc, "Enable Is Link on heading if the column title itself should link somewhere")
    doc.add_heading("Newsletter (footer)", level=2)
    bullet(doc, "Footer Middle: newsletter heading, email placeholder, button label")
    bullet(doc, "Global: Mailchimp Subscribe URL powers the actual subscribe form")
    doc.add_page_break()

    # 7. Media
    doc.add_heading("7. Media Library", level=1)
    doc.add_paragraph("Path: Media Library in the left sidebar (folder icon).")
    add_image(doc, "media-library.png", "Figure 3 - Media Library")
    doc.add_heading("Uploading files", level=2)
    numbered(doc, "Click Media Library in the sidebar")
    numbered(doc, "Click Add new assets or drag files into the window")
    numbered(doc, "Select images, PDFs, videos, or other allowed files")
    numbered(doc, "After upload, click an asset to add Alternative text (important for accessibility)")
    doc.add_heading("Using media on pages", level=2)
    numbered(doc, "When editing a page, click any Media field")
    numbered(doc, "Choose from library or upload a new file")
    numbered(doc, "For banners and heroes, use high-quality images (WebP, JPG, or PNG)")
    numbered(doc, "For brochures and spec sheets, upload PDF files in file/media fields")
    note(doc, "Reuse existing assets from the library instead of uploading duplicates.")
    doc.add_page_break()

    # 8. SEO
    doc.add_heading("8. SEO on Every Page", level=1)
    doc.add_paragraph("Most pages include an SEO component with these fields:")
    bullet(doc, "Meta Title - page title in Google and browser tabs")
    bullet(doc, "Meta Description - short summary for search results")
    bullet(doc, "Meta Image - image for social sharing (Facebook, LinkedIn)")
    bullet(doc, "Meta Image Alt Text - description of the share image")
    bullet(doc, "Canonical URL - preferred URL if the page has duplicates")
    bullet(doc, "No Index / No Follow - hide page from search engines when needed")
    bullet(doc, "Extra SEO (head markup) - advanced; only use if instructed by developers")
    bullet(doc, "Meta Keywords - optional comma-separated keywords")
    doc.add_page_break()

    # Page sections 9-23 - condensed but complete
    pages = [
        (
            "9. Homepage",
            "Content Manager > Home",
            "/",
            [
                "Banner - repeatable hero slides (video or image, title, description, buttons)",
                "Blocks - add sections: Our Drones, Solutions, Story, Testimonials, FAQ, News, Partners, etc.",
                "Use Split Reveal Section for headline with {highlighted text} in curly braces",
                "Reorder blocks by dragging. Remove unused blocks.",
            ],
        ),
        (
            "10. Products",
            "Content Manager > Products",
            "/products/{slug}/",
            [
                "Create entry > Title (slug auto-generates from title)",
                "Add blocks: Hero, Feature cards, 360 showcase, Specifications, Brochure download, Bottom CTA",
                "PDB Product Line block creates tabbed sub-pages under the product URL",
                "Publish when ready. Slug changes require updating links elsewhere.",
            ],
        ),
        (
            "11. Component Pages",
            "Content Manager > Component pages",
            "/component/{slug}/",
            [
                "Same block library as Products - for hardware marketing pages (e.g. axl OneView)",
                "Set slug carefully - it becomes the URL path",
            ],
        ),
        (
            "12. Partner Pages",
            "Content Manager > Partner",
            "/{slug}/",
            [
                "Slug is the top-level URL (e.g. resellers becomes /resellers/)",
                "Banner title, description, and image at the top",
                "Use PDB Product Line (tabs) or PDB Single Page blocks for product content",
            ],
        ),
        (
            "13. Industry Pages",
            "Content Manager > Industry",
            "/industry/{slug}/",
            [
                "Title and Description define the page",
                "Blocks: Image Banner, Tab View (use cases), Feature Product, Full Width Slider, Media Container",
                "Use {curly braces} in slider text for bold highlights",
            ],
        ),
        (
            "14. Software Pages",
            "Content Manager > Software",
            "/software/{slug}/",
            [
                "Blocks: Software app intro, audience section, features grid, launch banner, CTA",
            ],
        ),
        (
            "15. About Pages",
            "Content Manager > About",
            "/about/{slug}/",
            [
                "Banner title and description for the hero",
                "Blocks: Global Presence map, Status Counter, Our Story, Stacked Cards, Three Column Grid",
            ],
        ),
        (
            "16. Generic Pages",
            "Content Manager > Pages",
            "/{slug}/",
            [
                "Slug is the exact URL path (e.g. privacy-policy becomes /privacy-policy/)",
                "Blocks: Banner section, Content (HTML) for rich text body",
            ],
        ),
        (
            "17. News and Blog",
            "News listing / Blog listing (single) + News Detail / Blog Detail (collection)",
            "/news/ and /blog/",
            [
                "Listing pages: edit banner and grid title on News listing or Blog listing",
                "Create articles in News Detail or Blog Detail",
                "Set banner title, category, grid thumbnail image, and SEO",
                "Listing grids auto-show published detail entries",
                "Optional external link: set Button text + External link to skip detail page",
            ],
        ),
        (
            "18. Case Studies",
            "Case study (listing) + Case Study Detail (collection)",
            "/case-studies/",
            [
                "Same pattern as News/Blog",
                "Detail blocks: Key Highlights, Gallery, Applications, Share, Download, CTA",
            ],
        ),
        (
            "19. Careers",
            "Career (landing) + Career Job (collection)",
            "/career/",
            [
                "Career landing: Banner, Intro, Open Positions block (auto-lists published jobs)",
                "Career Job: title, slug, location, experience, detail sections",
                "Job applications appear in Career Application (Section 24)",
            ],
        ),
        (
            "20. Team Page",
            "Content Manager > Team",
            "/team/",
            [
                "Banner and blocks: Main Team Members, Team Strip, Team Members grid, CTA",
            ],
        ),
        (
            "21. Support and Downloads",
            "Content Manager > Support",
            "/support/",
            [
                "Support - Product catalog block: define tab Categories, then product cards",
                "Each product card can link to a detail page at /support/{slug}/",
                "Download Modal on Support page controls popup labels for file downloads",
                "Visitors fill a form before downloading - submissions in Support Download Inquiry",
            ],
        ),
        (
            "22. Contact Page",
            "Content Manager > Contact",
            "/contact/",
            [
                "Notification Email - inbox for contact form AND quote popup emails (not shown on site)",
                "Blocks: Banner, Main section (form heading + contact info), Locations, CTA",
                "Submissions stored in Contact Inquiry (Section 24)",
            ],
        ),
        (
            "23. Rent a Drone",
            "Content Manager > Rent a Drone",
            "/rent-a-drone/",
            [
                "Blocks: Intro, Split reveal, Services, Text block, Bottom banner, CTA",
            ],
        ),
    ]

    for title, path, url, steps in pages:
        doc.add_heading(title, level=1)
        doc.add_paragraph(f"Path: {path}")
        doc.add_paragraph(f"Live URL: {url}")
        for step in steps:
            bullet(doc, step)
        doc.add_page_break()

    # 24. Forms
    doc.add_heading("24. Form Submissions and Exports", level=1)
    add_image(doc, "form-submissions.png", "Figure 4 - Form submission collections")
    doc.add_heading("Where submissions are stored", level=2)
    table = doc.add_table(rows=1, cols=3)
    table.style = "Table Grid"
    hdr = table.rows[0].cells
    hdr[0].text = "Website form"
    hdr[1].text = "Content Manager collection"
    hdr[2].text = "Email alert?"
    rows = [
        ("Contact page (/contact/)", "Contact Inquiry", "Yes - to Contact > Notification Email"),
        ("Request a Quote popup", "Request Quote Inquiry", "Yes - same inbox"),
        ("Support download popup", "Support Download Inquiry", "No"),
        ("Career job application", "Career Application", "No (resume saved in Media Library)"),
    ]
    for form, coll, email in rows:
        row = table.add_row().cells
        row[0].text = form
        row[1].text = coll
        row[2].text = email
    doc.add_paragraph()
    warning(doc, "Form submissions are read-only. Do not edit visitor data manually.")
    doc.add_heading("Viewing submissions", level=2)
    numbered(doc, "Content Manager > Collection types > choose the inquiry type")
    numbered(doc, "Click an entry to view name, email, message, and other fields")
    numbered(doc, "Career Application entries include a Resume file link")
    doc.add_heading("Exporting to CSV", level=2)
    numbered(doc, "Sidebar > Form exports - download CSV per form type or all combined")
    numbered(doc, "Or open a submission list and click Export CSV in the top actions bar")
    doc.add_paragraph("Export files:")
    bullet(doc, "contact-inquiries.csv")
    bullet(doc, "request-a-quote.csv")
    bullet(doc, "career-applications.csv (includes resume URL)")
    bullet(doc, "support-download-inquiries.csv")
    bullet(doc, "all-form-submissions.csv")
    doc.add_page_break()

    # 25. Quick reference
    doc.add_heading("25. Quick Reference", level=1)
    ref = doc.add_table(rows=1, cols=3)
    ref.style = "Table Grid"
    h = ref.rows[0].cells
    h[0].text = "Site section"
    h[1].text = "Edit in Content Manager"
    h[2].text = "URL"
    quick = [
        ("Homepage", "Home", "/"),
        ("Header / Footer", "Global", "(everywhere)"),
        ("Product page", "Products", "/products/{slug}/"),
        ("Component page", "Component pages", "/component/{slug}/"),
        ("Partner page", "Partner", "/{slug}/"),
        ("News article", "News Detail", "/news/{slug}/"),
        ("Blog post", "Blog Detail", "/blog/{slug}/"),
        ("Job posting", "Career Job", "/career/{slug}/"),
        ("Contact form data", "Contact Inquiry", "-"),
        ("Quote popup data", "Request Quote Inquiry", "-"),
        ("Images and files", "Media Library", "-"),
        ("URL redirects", "Redirect URLs (plugin)", "-"),
    ]
    for section, cm, url in quick:
        r = ref.add_row().cells
        r[0].text = section
        r[1].text = cm
        r[2].text = url

    doc.add_paragraph()
    doc.add_heading("Highlight text syntax", level=2)
    doc.add_paragraph(
        "On Split Reveal, Full Width Slider, and similar blocks, wrap words in {curly braces} "
        "to make them bold on the website. Example: {TKM Logistics} made their journey efficient."
    )
    doc.add_heading("Need help?", level=2)
    doc.add_paragraph(
        "Contact your development team for new page types, broken layouts, or permission issues. "
        "This manual covers content editing only - not CMS field or structure changes."
    )

    doc.save(OUTPUT)
    print(f"Wrote {OUTPUT}")


if __name__ == "__main__":
    build_manual()
