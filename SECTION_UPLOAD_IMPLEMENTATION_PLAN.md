# Education, Certifications, Contact + Cloudinary Upload Plan

## Goal
Add three missing public portfolio sections and make them editable in Admin Studio, including upload-ready fields for resume, project images, certification badges, and education logos.

## Data Model Changes
- `EducationItem`: title, institution, location, period, description, bullets[], tags[], image, linkLabel, linkUrl.
- `CertificationItem`: title, issuer, issuedAt, image, credentialUrl, category.
- `ContactInfo`: eyebrow, heading, copy, email, phone, location, calendlyUrl, ctaLabel, ctaUrl.
- `uploadConfig`: cloudName, uploadPreset, folder.

## Public Sections
- `EducationSection`: premium timeline/bento layout, editable content.
- `CertificationsSection`: credential proof grid, compact but credible, supports badge image + credential link.
- `ContactSection`: strong conversion CTA, direct email/social/contact actions.

## Admin Studio
- Add sections: Education, Certifications, Contact.
- Add repeatable item editors.
- Add upload fields that support:
  1. Direct URL paste.
  2. Cloudinary unsigned upload if cloudName + uploadPreset configured.
  3. Local preview before upload.

## Upload Architecture
- Browser-only unsigned upload to Cloudinary endpoint:
  `https://api.cloudinary.com/v1_1/{cloudName}/auto/upload`
- Required user-provided config:
  - cloudName
  - unsigned uploadPreset
- Never store API secret in frontend.

## Verification
- TypeScript build passes.
- Admin scroll responsive remains fixed.
- Public sections render and scroll.
- Upload helper handles missing config gracefully.
