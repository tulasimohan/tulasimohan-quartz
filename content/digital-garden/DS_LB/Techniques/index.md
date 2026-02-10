# Techniques Index

## Static Techniques
```dataview
TABLE WITHOUT ID
link(file.link, file.name) as Technique,
join(list(filter(file.outlinks, (x) => contains(x.file.folder, "Papers"))).file.link) as "Papers Using This",
join(list(filter(file.outlinks, (x) => contains(x.file.folder, "Problems"))).file.link) as "Problems Solved"
FROM "Techniques/Static"
SORT file.name ASC
```

## Dynamic Techniques
```dataview
TABLE WITHOUT ID
link(file.link, file.name) as Technique,
join(list(filter(file.outlinks, (x) => contains(x.file.folder, "Papers"))).file.link) as "Papers Using This",
join(list(filter(file.outlinks, (x) => contains(x.file.folder, "Problems"))).file.link) as "Problems Solved"
FROM "Techniques/Dynamic"
SORT file.name ASC
```

## Communication Complexity Techniques
```dataview
TABLE WITHOUT ID
link(file.link, file.name) as Technique,
join(list(filter(file.outlinks, (x) => contains(x.file.folder, "Papers"))).file.link) as "Papers Using This",
join(list(filter(file.outlinks, (x) => contains(x.file.folder, "Problems"))).file.link) as "Problems Solved"
FROM "Techniques/Communication_Complexity"
SORT file.name ASC
```

