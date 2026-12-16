# top10-wordfreq-20261215

Fastest top-10 word frequency in Node, for the make.fun sprint
of the same name. One pass over the input buffer counts lowercase
a-z words in a Map (exact for words like "constructor" and for
hash-colliding words), then the ten highest counts are written
as "word count" lines, ties in ascending byte order.

## Run it

```sh
node main.ts
```

Reads `/input/<id>.in`, writes `/output/<id>.out`.
