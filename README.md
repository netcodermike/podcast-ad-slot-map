# Podcast Ad Slot Map

Choose a set of candidate podcast ad breaks that maximizes editorial priority while respecting a minimum gap.

![Sample run from Podcast Ad Slot Map](docs/demo.webp)

## Run

Install Node.js 22 or newer. Run these commands from the repository root.

```sh
node app.mjs sample.json
```

Replace `sample.json` with a JSON file following the same structure. The app prints a JSON report to standard output.

Use integer seconds. Each candidate contains a start time and integer priority. The minimum gap is measured from the end of an ad to the next start. Weighted interval scheduling considers all allowed combinations.

## Verify

Run `python check.py` with Python 3.11 or newer after the build step when applicable. The check verifies the bundled scenario and confirms that an invalid input returns an error.

## Report field `adSeconds`

Totals seconds occupied by the selected ads, excluding mandatory gaps. Input files can use UTF-8 with or without a byte order mark.
