# IEEE SIGHT INSAT Website

Website of the **IEEE Special Interest Group on Humanitarian Technology (SIGHT)** at the INSAT Student Branch. It is built on the IEEE INSAT Student Branch website's stack (Vite + React + Tailwind + Contentful + Cloudinary) and reads from the same Contentful space, filtered to the SIGHT chapter.

- Site identity (name, email, socials, join form) lives in `src/config/site.ts`.
- Brand colours are the `sight` (orange `#C25100`) and `ieee` (blue `#00629B`) scales in `tailwind.config.js`.
- Team, activities and upcoming items are filtered by the SIGHT chapter entry id; events are matched on their `chapter` text.

### Deployment

Every push to `sight-website` builds the site and uploads it over FTP to `ftp.smart-sfax.org`, folder `/sight-insat.ieee.tn/`, which serves **https://sight-insat.ieee.tn** (`.github/workflows/deploy.yml`). It can also be run by hand from the Actions tab.

The FTP login comes from the repository secrets `ftp_username` and `ftp_password`.

---

Welcome to the new repository for the IEEE INSAT Student Branch Website! This repository has been created to address the issue of clutter in the previous repository, particularly caused by large video and photo assets. As such, we kindly ask all developers to refrain from uploading large assets directly to this GitHub repository.

## Guidelines for Developers

1. **Avoid Uploading Large Assets:** Please refrain from uploading large video and photo assets directly to this repository. Large assets bloat the repository size and make it harder to manage. Instead, consider using external services such as Cloudinary for image hosting and YouTube for video hosting.

2. **Alternative Solutions:**

   - **Cloudinary:** Utilize Cloudinary for image hosting. It provides efficient image management and delivery solutions.
   - **YouTube:** Upload videos to YouTube and embed them into the website. This reduces the repository size and ensures smooth playback for visitors.

3. **Documentation:**
   - **Framework:** The website is built using React.
   - **Technologies:** Key technologies used include:
     - Vite for the build tool.
     - React Router for routing.
     - Tailwind CSS for styling.
     - React Query for data fetching.
     - Contentful for content management.
     - Cloudinary for image hosting.
     - PNPM for package management.
   - **Secrets Management:** Ensure sensitive information such as API keys and access tokens are stored securely. Utilize environment variables or a secrets management solution to protect this information.

## Contributing

We welcome contributions from all developers! If you'd like to contribute to the IEEE INSAT Student Branch Website, please follow these steps:

1. Fork the repository.
2. Create a new branch for your feature or bug fix.
3. Make your changes.
4. Test your changes thoroughly.
5. Commit your changes with clear and descriptive messages.
6. Push your changes to your fork.
7. Submit a pull request to the main repository.

## Issues and Support

If you encounter any issues with the website or have any questions, please don't hesitate to open an issue in this repository. We'll do our best to address it promptly.

Thank you for your contributions and for helping to maintain the IEEE INSAT Student Branch Website! 🚀

## TODO List

Here are tasks to do:

[] Improve the Website's SEO.
[] Improve the Website's Animations.
[] Check if there is any room for performance gains.
[] Work with Media Team to improve the graphical chart of the website.
[] Refactor the code, remove redundancies.
[] Document the code.
