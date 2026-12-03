# A4Programming — Assets Directory Guide

Place your official brand, profile, application, and project visual assets in the following directories:

## 1. Brand Logo (`public/assets/brand/`)
- Path: `public/assets/brand/logo.svg` (or `.png` / `.webp`)
- Referenced in: `src/data/site.ts` (`assetsGuide.logoPath`) and `src/components/ui/BrandLogo.tsx`

## 2. Profile Photo (`public/assets/profile/`)
- Path: `public/assets/profile/profile.jpg` (or `.webp` / `.png`)
- Referenced in: `src/data/site.ts` (`assetsGuide.profilePhotoPath`)

## 3. Published Application Icons (`public/assets/applications/icons/`)
Place square (512x512) icons for your Google Play applications here:
- `lamma-icon.png`
- `majma-icon.png`
- `currency-icon.png`
- `mayyar-icon.png`
- Referenced in: `src/data/applications.ts` (`iconAssetPath`)

## 4. Published Application Screenshots (`public/assets/applications/screenshots/`)
Place real Google Play store screenshots here, organized by application slug:
- `public/assets/applications/screenshots/lamma/`
- `public/assets/applications/screenshots/majma-al-thakireen/`
- `public/assets/applications/screenshots/syrian-currency-converter/`
- `public/assets/applications/screenshots/learning-with-mayyar/`

## 5. Project Images (`public/assets/projects/`)
Place real system/interface screenshots for your portfolio projects here:
- `bestrate.png`
- `lamma.png`
- `majma.png`
- `moqawalaty.png`
- `tkkram.png`
- `syrian-currency-converter.png`
- `learning-with-mayyar.png`
- Referenced in: `src/data/projects.ts` (`assetPath`)
