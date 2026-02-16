import cds from "@sap/cds";
import React from "react";
import { renderToString } from "react-dom/server";
import type { Response } from "express";
// Enhanced HTMX middleware that accepts both string and JSX components
export const htmlTemplate = (reactContent: string) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CAP Shell </title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
    <meta property="og:image" content="/img/og_default.png">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:image" content="/img/og_default.png">

    <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
   <script src="https://unpkg.com/htmx.org@2.0.7"></script>
   <script src="https://unpkg.com/htmx-ext-form-json"></script>
  <script src="https://unpkg.com/htmx.org/dist/ext/json-enc.js"></script>
 
</head>
${reactContent}
</html>
`;

// Middleware function to add to CDS context with auto-detection
export const htmxMiddleware = (req: cds.Request, res: any, next: any) => {
  Object.assign(req, {
    render: (component: React.ReactNode) =>
      sendHtml(req, htmlTemplate(renderToString(component))),
    html: (htmlString: string) => sendHtml(req, htmlTemplate(htmlString)),
  });

  next();
};

export function render(req: cds.Request, component: React.ReactNode): Response | undefined {
  return sendHtml(req, htmlTemplate(renderToString(component)));
}
export function sendHtml(req: cds.Request, html: string): Response | undefined {
  req?.http?.res.setHeader("Content-Type", "text/html");
  return req?.http?.res.send(html);
}
