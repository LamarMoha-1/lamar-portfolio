# Resume folder

Put the resume PDF here, named exactly:

```
lamar-resume.pdf
```

The full path served by the site is `/resume/lamar-resume.pdf`, which is what
`resumePath` in `src/data/contact.ts` points to.

Until that file exists, the "Download Resume PDF" button shows a fallback
message instead of downloading a broken file.
