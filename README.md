# Paris at sunset

**[Ride it in your browser](https://linkoinsight.github.io/paris-at-sunset/)**, on a phone or a computer. From Notre-Dame to the Eiffel Tower while the sun goes down, with sixteen postcards on the way.

[![A rider with a beret on a bridge over the Seine at sunset](share.jpg)](https://linkoinsight.github.io/paris-at-sunset/)

## How it was made

It started from one sentence, given to [Windfall](https://github.com/linkoinsight/windfall), a free assistant for Windows:

> Build me a game where I can ride a bike through Paris at sunset

Windfall ran the job on Claude Opus 5.6, through the Claude Code that was already on the computer. That gave the first game. A second request asked for a version for the web that starts quickly and works on phones. Windfall worked on that one by itself for 3 hours and 46 minutes, and had it judged four times along the way by an AI that had not made it: 8.0, 8.3, 8.4 and 8.5 out of 10. It mended what was pointed out each time. No person has written any of the code. Only this page and the line about how it was made were put in afterwards.

## What is not perfect

- It has been tried with simulated phones, not on many real ones. Older phones run it with fewer pictures a second.
- A few stretches, such as Quai de Conti and Quai Voltaire, are plainer than the sights.

Did it not run on yours? [Tell what happened](https://github.com/linkoinsight/paris-at-sunset/issues), and with which phone or browser.

## Credits and licences

- **Streets, buildings and trees:** © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). What is in `map/` is derived from their database and is available under the [Open Database Licence](https://opendatacommons.org/licenses/odbl/1-0/).
- **Ground heights:** IGN, [RGE ALTI](https://geoservices.ign.fr/rgealti), [Licence Ouverte](https://www.etalab.gouv.fr/licence-ouverte-open-licence/).
- **Music:** Erik Satie, Gymnopédies No. 1 and No. 3, played by Michael Laucke, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The volume was evened out and the files made smaller; these versions carry the same licence. Gymnopédie No. 2 and "Parisian": Kevin MacLeod, [incompetech.com](https://incompetech.com/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), made smaller.
- **Letters:** Cormorant Garamond and Josefin Sans, [SIL Open Font License](https://openfontlicense.org/).
- **Drawn with** [three.js](https://threejs.org/), MIT.
- The game's own code: MIT, see [LICENSE](LICENSE).
