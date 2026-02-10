# Problem Index

## Data Structure Problems

### Static Problems
```dataview
TABLE WITHOUT ID
link(file.link, file.name) as Problem,
filter(file.inlinks, (x) => contains(x.file.folder, "Papers")).file.link as "Papers",
join(filter(file.inlinks, (x) => contains(x.file.folder, "Techniques")).file.link) as "Techniques"
FROM "Problems/Data_Structures/Static"
SORT file.name ASC
```




### Dynamic Problems
```dataview
TABLE WITHOUT ID
link(file.link, file.name) as Problem,
filter(file.inlinks, (x) => contains(x.file.folder, "Papers")).file.link as "Papers",
join(filter(file.inlinks, (x) => contains(x.file.folder, "Techniques")).file.link) as "Techniques"
FROM "Problems/Data_Structures/Dynamic"
SORT file.name ASC
```

### Problems with Both Static and Dynamic Variants
```dataview
TABLE WITHOUT ID
link(file.link, file.name) as Problem,
filter(file.inlinks, (x) => contains(x.file.folder, "Papers")).file.link as "Papers",
join(filter(file.inlinks, (x) => contains(x.file.folder, "Techniques")).file.link) as "Techniques"
FROM "Problems/Data_Structures/Both"
SORT file.name ASC
```

## Communication Complexity Problems
```dataview
TABLE WITHOUT ID
link(file.link, file.name) as Problem,
filter(file.inlinks, (x) => contains(x.file.folder, "Papers")).file.link as "Papers",
join(filter(file.inlinks, (x) => contains(x.file.folder, "Techniques")).file.link) as "Techniques"
FROM "Problems/Communication_Complexity"
SORT file.name ASC
```
