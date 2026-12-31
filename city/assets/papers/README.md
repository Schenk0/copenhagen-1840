# Reading the notices

The [Royal Danish Library’s newspaper batch 400027101486](https://doi.org/10.21994/loar7637) identifies the material as public domain. The full sheets on the street are reduced copies of the digital pages. The clippings use the actual type from the same scans at the original resolution. The newspaper is often referred to as *Adresseavisen*.

## Wednesday, 10 June 1840, no. 133

At [the newspaper office](../../src/ostergade/REFERENCE.md) the two readers hold the front page. The full reader shows the four pages of the main issue and the two pages of its supplement in order. **Find it on the page** centres a short item on each sheet. English text condenses the Danish. It is not a full transcription.

Run `bash scripts/art/issue.sh /path/to/pages` with the six presentation scans, in order 0355B, 0356A, 0356B, 0357A, 0357B and 0358A, named as below. [The crop settings](../../scripts/art/issue.sh) remove blank margins. The desk uses a 1,024 pixel wide front page. The reader uses 2,250 pixel wide copies. The web edition fetches each of those on first reading. The single HTML file carries all six.

The reader opens **The live catch** on page 3 and **The fish wagons** on page 5. Find *Røgede Makrel* in the right column of [the supplement](page5.webp). The [field notes](../../MORNING-PAPER.md) show a separate collection of [source clippings](../../sources/README.md) from several dates. That collection includes the following day’s customs report.

## Clippings

| Issue in June 1840 | Digital page | Scan | Extract |
| --- | --- | --- | --- |
| 5 June | 3 | 0347B | [Textiles at auction](auction.webp), top of right column |
| 9 June | 4 | 0354A | [The brewery](brewery.webp), foot of right column |
| 10 June | 2 | 0356A | [The green parasol](parasol.webp) and [the sewing bag](sypose.webp), adjacent notices under *Efterlysning* |
| 10 June | 2 | 0356A | [A beaded purse and a boy’s cap](sadel.webp), first three lines of the right-hand column |
| 10 June | 2 | 0356A | [The spectacles](briller.webp), upper right column, reward at Vandkunsten 180 |
| 10 June | 2 | 0356A | [The shoes](shoes.webp), foot of middle column under *Efterlysning* |
| 10 June | 6 | 0358A | [Board wagon](vogn.webp), first column, [Silkegaden 42](../../src/silkegade/REFERENCE.md) |
| 10 June | 6 | 0358A | [Chestnut mare](hoppe.webp), next two lines, [Vesterbro 73](../../src/rodhoppe/REFERENCE.md) |
| 10 June | 6 | 0358A | [Horse at the White Swan](svane.webp), next three lines, [Studiestrædet 62](../../src/hvidesvane/REFERENCE.md) |

Use [the extraction script](../../scripts/art/notices.sh) with the four presentation JPEG 2000 files from the collection. Run `bash scripts/art/notices.sh /path/to/pages` in the city directory. The June 10 page 2 file is named `adresseavisen1759-1840-06-10-01-0356A-presentation.jp2`. Substitute `0358A` for the sixth page. The latter also supplies the small [sheet posted on the street](supplement.webp). The English summaries condense the notices. Where the papers hang, and who sees them there, are staged.

The first two properties appear in the registers for [Strand 16](https://slaegtsbibliotek.dk/2023/904161.pdf#page=15) and [Frimands 123](https://slaegtsbibliotek.dk/2023/904153.pdf#page=38). See the [house on Sophiegaden](../../src/sophiegade/REFERENCE.md) for the return address. The numbers in the paper refer to properties within the old quarters.

The display and handwriting fonts are distributed under their [respective](OFL.txt) [licenses](OFL-HerrVonMuellerhoff.txt).
