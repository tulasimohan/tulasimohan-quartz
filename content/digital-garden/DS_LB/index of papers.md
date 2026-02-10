# All

## All
```dataview
TABLE WITHOUT ID
link(file.link, title) AS "Title", authors, year, techniques, problems
FROM "Papers"
SORT year
```

## Neither Static nor Dynamic
```dataview
TABLE WITHOUT ID
link(file.link, title) AS "Title", authors, year, techniques, problems, Model,InorOut
FROM "Papers"
SORT year
WHERE (
	!contains(Model,"Static") AND
	!contains(Model,"Dynamic")
)
```



## Static
```dataview
TABLE WITHOUT ID
link(file.link, title) AS "Title", authors, year, techniques, problems
FROM "Papers"
SORT year
WHERE icontains(Model,"Static")
```



## Dynamic

```dataview
TABLE WITHOUT ID
link(file.link, title) AS "Title", authors, year, techniques, problems
FROM "Papers"
SORT year
WHERE icontains(Model, "Dynamic")
```





