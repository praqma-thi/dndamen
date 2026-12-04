# DnDamen

A small Jekyll site for keeping track of our adventures.

## Data structure

Content is stored as YAML in `_data/`:

- `players.yml` maps player IDs to aliases
- `items.yml` stores items with stable IDs, names, Markdown descriptions and tags.
- `adventures.yml` lists adventure slugs in navigation order.
- Adventure-specific data lives in `_data/<adventure-slug>/`.
  - `adventure.yml` stores the adventure's name, description, logo and image gallery.
  - `characters/<id>.yml` stores player character information and an optional `background` text block.
  - `npcs/<id>.yml` stores NPC information.
  - `npc_groups.yml` defines NPC group names and their display order.
  - `sessions/<number>.yml` stores a session's activity log.
  - `map.yml` stores a map image and location information.
- Adventure assets live in `assets/<adventure-slug>/` (logo/map/art/...).
- Shared templates exist in `_layouts/adventure.html` and `_includes/adventure/`.

## Run locally with Docker

Build the image and start the Jekyll server:

```sh
docker build -t dndamen .
docker run --rm -p 4000:4000 -v "$PWD:/site" dndamen
```

Open [http://localhost:4000](http://localhost:4000).
