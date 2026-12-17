# How to edit your site

The site is [https://www.jessicatiwari.com.np](https://www.jessicatiwari.com.np). The editor is [https://www.jessicatiwari.com.np/admin/](https://www.jessicatiwari.com.np/admin/). There is also a small Editor link in the footer.

You do not need to write code. When you save, the change is published on its own.

## One-time setup

Do this once, after the update is merged.

1. Merge the pull request on GitHub.
2. Open the repository, then the **Actions** tab. A workflow named **Site** should run. Wait until it is green. If GitHub asks you to enable Actions, or to approve the workflow, approve it.
3. Let that workflow update the published site.
   - Go to **Settings → Actions → General**.
   - Under **Workflow permissions**, choose **Read and write permissions**.
   - Save.
   - If the first Site run failed because it could not write, open Actions and run it again.
4. Check **Settings → Pages**. It should already be set. Leave it as:
   - **Source:** Deploy from a branch
   - **Branch:** `gh-pages`, folder `/ (root)`
   - **Custom domain:** `www.jessicatiwari.com.np`

   Do not switch the source to GitHub Actions, and do not remove the custom domain.
5. Create a personal access token. This is the key for the editor. It is not stored in the repository, and it is not a password for the website.
   - On GitHub, open your profile photo, then **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
   - Token name: `Portfolio editor`.
   - Expiration: 90 days is a reasonable start. When it expires, make a new one the same way.
   - Repository access: **Only select repositories**, then choose **Portfolio**.
   - Permissions: **Repository permissions → Contents → Read and write**.
   - Generate the token and copy it. GitHub shows it only once.
6. Open [https://www.jessicatiwari.com.np/admin/](https://www.jessicatiwari.com.np/admin/).
7. Click **Sign In Using Access Token**.
8. Paste the token and sign in.

The token stays in that browser. Next time, open `/admin` in the same browser and you should still be signed in.

Do not email the token, and do not put it in a file in the repository. If someone else might have it, delete that token on GitHub and make a new one.

On your own computer, the editor may also show **Work with Local Repository**. Ignore that. It only works in a local setup. On the public site, use the access token.

## What happens when you save

The editor writes your change to the `main` branch. GitHub then rebuilds the site and publishes it. That usually takes one or two minutes. Refresh the live page. If you still see the old version, hold Shift and click reload.

If a save does not appear, open the **Actions** tab. The last successful version stays online if a build fails.

Do not turn on a branch rule that blocks you from pushing straight to `main`. The editor publishes by committing to `main`. A rule that forces a pull request will stop saves from going out.

## Homepage motion

A few extra fields sit on **Profile**:

- **Status pill** is the short line with the green dot.
- **Rotating roles** are the phrases that type under your name. Add, remove, or drag them.
- **Header button** is the dark pill at the top right.
- **Side card title** and **Side card text** are the card beside the experience list.

On a platform or a project, **Hover preview** is an optional short video or GIF. It plays when someone hovers the card. Leave it empty and the CRM or membership card uses the built-in sample animation. Set **Built-in illustration** to None when you would rather show only your own images.

A file in that field has to be an MP4, WebM, or GIF under 1 MB. GitHub receives the video as part of the save, and it closes a larger upload. The editor then says “Failed to fetch,” and none of the text in that save is stored. Remove the file and save again to keep the writing. For a longer clip, paste a direct link to the file — the address must end in `.mp4`, `.webm`, or `.gif` — and save without using Retrieve. A YouTube or Drive page will not play on the card.

## Change the homepage text

Open **Profile**.

That screen has the headline, the short intro, the about text, the availability line, the email, and the social links.

To bold your name in the intro, write it as `**Jessica Tiwari**`.

The first button scrolls to Work. The second button opens an email to you, with the subject you set. There is no CV on the site. Do not add a phone number, a date of birth, or a résumé.

## Add a project

1. Open **Projects**.
2. Use the add button on the list.
3. Fill in the title and a short summary.
4. Add stack tags if you want them.
5. **Code URL** is the GitHub link. **Live URL** is a demo that is actually up. Leave either box empty and that button will not be shown.
6. If a demo is offline, leave Live URL empty. You can put a short note, such as `Hosted demo is offline.`
7. Drag the handle beside a project to move it up or down.
8. Save.

## Add a role

1. Open **Experience**.
2. Add a role at the top if it is your current one.
3. Fill in the role, the company, the location, and the dates.
4. Turn on **Current role** if you are still in it, and leave the end date empty.
5. Under **Impact**, add one statement per result. Keep the numbers.
6. Drag to reorder. The top role is shown first.
7. Save.

## Add a platform

1. Open **Selected work**.
2. Create a new platform.
3. Leave **Show on the site** as **Hide** until the page is ready. Choose **Show** when you want it public.
4. **Title** is the short name. It becomes the address. A title of `Billing platform` becomes `/work/billing-platform/`.
5. **Headline** is the large line at the top of the page.
6. **Card summary** is the sentence on the homepage, and the text link previews use.
7. Fill in the opening, the problem, the approach, the modules, how the engineering stayed human-led, and the outcome. Describe the product. Do not write it as a list of tasks you did.
8. Upload the architecture diagram on **Architecture image**. In **Architecture image description**, write what the diagram shows, in a sentence or two. That text is for someone who cannot see the picture.
9. Put screenshots in **Gallery**. Upload each one and describe it.
10. The CRM page includes a sample picture of the product, with made-up names. To replace it, set **Built-in illustration** to **None** and add your own images to the gallery.
11. Keep client names, private member data, and anything you cannot share out of the text. The confidentiality note at the bottom is there for that.
12. Drag the platforms in the list to reorder them. Lower numbers appear first. Dragging sets the number for you.
13. Save. When the page is ready, switch it to **Show** and save again.

The line under the work section, about platforms still in progress, is edited in **Profile** as **Work footnote**.

## Upload an image

Use the image control on the field. The file is saved into the repository and goes out with the next build.

Export screenshots at about 1600 pixels wide. A very large photo makes the page slow, because uploaded images are published as they are.

## Remove something

Open the list, delete the item, and save. It leaves the site on the next build.

## Sign in again later

Open `/admin`. If the browser asks, click **Sign In Using Access Token** and paste a token. When a token expires, make a new one with the same settings as in the one-time setup.
