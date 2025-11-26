# Frontend Techincal Test

We are building a marketplace where sellers can upload their jewelleries for sale.

We are currently in the process of developing a new UI for adding stone details for an item. At present, we have two categories of stones: diamonds and gemstones (which encompass all other gemstones)

The objective is to create a UI that includes two buttons for toggling the form used to add new stones. Once the user saves the form, it should transform into a button-like element, displaying the stone type (Diamond/Gemstone), quantity and carat weight of stone by default. When the saved stone is clicked on, it should expand to reveal a pre-filled form, allowing users to edit the details.

Upon completing the stone details and submitting the form, the user should be presented with a preview page that provides a summary of the stones.

To get a better understanding of requirements, take a look at figma link provided in "Styling Requirements"

## Functional Requirements

These are some functional requirements, you would need to implement these with the best possible solution

- For the stone detail form, dynamically render the form inputs using the list of attributes from `data/stoneAttributes.js`. Think of it as a mock request made to the server.
- For new diamonds, the stone type select component should be preset to `diamond` and should be disabled for update.
- For gemstones, the stone type select component should updateable but should not include diamond as an option

## Styling Requirements

- Follow the provided ui (for cases where something is missing you can come up with your own ui)
  https://www.figma.com/file/SgoaDgDYqNJaRrOaNIRNEX/Frontend-technical-test---UI?type=design&node-id=1%3A871&mode=design&t=Hl5s8WsV4EQydwm9-1
- Ignore font family but keep other font property

## Implementation Guidelines

- Use file-based routing (enable the use of /pages directory)
- Add necessary validations where required
- Use tailwind css classes
- Data persistance is not required
- Use comments to explain important functions and processes

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm run dev

# yarn
yarn dev

# bun
bun run dev
```
