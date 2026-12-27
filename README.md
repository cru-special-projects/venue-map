# Venue map

A small web page that shows a building's floor maps. Tap a room to zoom to it, or search by name.
Made for Cru's Winter Conference app.

- `venues.js`: the Indianapolis floors and rooms.
- `venues/<Location>.js`: the same for every other location.
- `map.js`: how the page works. The notes at the top explain the link format.
- `img/`: the floor maps made by the Winter Conference designer.
- `sw.js`: saves the page on the phone so it opens on weak wifi. Raise the number in `BOX` when the page changes. A changed floor image needs a new file name.

This repo is public. Don't add session lists, staff maps, names or contact details.
