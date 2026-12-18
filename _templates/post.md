---
# A blog post hosted on your site.
#
# 1. Copy this file into _posts/
# 2. Rename it to YYYY-MM-DD-your-post-title.md
#      The date in the filename is the post's date.
#      The rest becomes the URL: fawazsiddiqi.dev/blog/your-post-title
# 3. Fill in the fields below, write the post under the second ---, and push.
#    It appears on the Writing page automatically, newest first.

title: "Your post title"
description: "One or two sentences. Shown on the Writing page card and in search results."
tags: [Cloud, Architecture]

# Optional: a shorter title for the browser tab and search results (aim for under 60
# characters). Used exactly as written, without " | Fawaz Siddiqi". The page heading,
# Writing page card and social share cards keep the title above.
# seo_title: "Shorter title for search"

# Optional: the picture used when the post is shared on LinkedIn, X, etc.
# Any size works: put the photo in assets/img/blog/ and change only the filename at
# the end. The /cdn-cgi/image/ part has Cloudflare crop it to 1200 x 630 and compress
# it, because X drops images over 4096 px and WhatsApp over ~300 KB.
# Leave this out to use the site's default card.
# image: /cdn-cgi/image/width=1200,height=630,fit=cover,quality=80,format=jpeg/assets/img/blog/your-image.jpg

# Optional: when you make a real update to the post (not a typo fix), set
# this to that day. Search engines then show the post as recently updated.
# last_modified_at: 2026-12-01

# Optional: turn on Mermaid diagrams. Then any ```mermaid code block in the post
# is drawn as a diagram, in light or dark to match the site. Leave it off when
# the post has no diagrams, so the page doesn't load the Mermaid library.
# mermaid: true
---

Write the post here in Markdown. Everything below is an example; delete it.

A normal paragraph, with **bold**, *italic* and a [link](https://fawazsiddiqi.dev).

## A section heading

- A bullet point
- Another one

1. A numbered step
2. Another step

> A quote or a callout.

Code gets syntax highlighting in both themes:

```python
def hello(name):
    return f"Hello, {name}"
```

An image (put the file in assets/img/blog/ first):

![What the image shows](/assets/img/blog/your-image.jpg)
