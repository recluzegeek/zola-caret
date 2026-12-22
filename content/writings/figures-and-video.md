+++
title = "Figures and video in a post"
date = 2026-12-20

[taxonomies]
tags = ["caret", "demo"]

[extra]
dek = "The figure and video components, called straight from Markdown."
+++

Caret ships two components for media. Both float on a soft shadow and take a serif-italic caption.

## A figure

{{< figure src="/writings/figure-demo.png" caption="A captioned image. Tap it to zoom." />}}

Set `wide` to let a figure break out of the reading column:

{{< figure src="/writings/figure-demo.png" alt="The same test pattern, full width" caption="The same image with <code>wide</code> set." wide={true} />}}

## A video

{{< video src="/writings/video-demo.mp4" poster="/writings/video-demo.jpg" caption="A self-hosted clip with a poster frame." />}}

## The Markdown behind it

{% raw %}
```markdown
{{< figure src="/writings/figure-demo.png" caption="A captioned image." />}}
{{< figure src="/writings/figure-demo.png" caption="Full width." wide={true} />}}
{{< video src="/writings/video-demo.mp4" poster="/writings/video-demo.jpg" caption="A clip." />}}
```
{% endraw %}

Plain `![alt](src)` images get the same shadow and zoom.
