# KadarWorks publisher website

Open `index.html` in a browser to preview the site. The site uses HTML, CSS, and JavaScript with local images and a local font. The theme follows the visitor’s device until they choose a mode. The site saves that choice in the browser.

## Publish with GitHub Pages

1. Extract the ZIP. Create a public repository named `kadarworks-site` on GitHub. Select **Add a README file** to create the default branch.
2. In the repository, choose **Add file → Upload files**. Drag the extracted contents into the upload page, including the `assets` folder. Commit the upload to the default branch. The repository should show `index.html` at its top level.
3. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**. Select `main` (or the repository’s default branch) and **/ (root)**, then click **Save**.
4. When the deployment finishes, open the URL under **Settings → Pages**. For this repository name it will usually be `https://YOUR-USERNAME.github.io/kadarworks-site/`. Add `#support` to link directly to the setup guide.

[GitHub Pages setup](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

For an existing GitHub Pages site, replace the previous site files with the extracted contents and commit them to the publishing branch.

## Edit the site

- Change the copy, publisher profile link, contact, asset details, and support guide in `index.html`.
- Adjust the light and dark palettes at the top of `assets/site.css`.
- The mascot is in `assets/images`. The ten original Asset Store screenshots are in `assets/gallery`. To add or replace a screenshot, update its gallery link and description in `index.html`.

The Open Sans display font license is included in `assets/fonts`.
