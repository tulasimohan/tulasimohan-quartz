---
title: {{title}}
authors: [{{authors}}]
year: {{date | format("YYYY")}}
publisher: {{publicationTitle}}
keywords: [{{allTags}}]
status: 
zotero_key: {{citekey}}
---
# {{title}}

> [!NOTE]

> **Meta: Abstract**
{{abstractNote}}

> [!NOTE]

> **Meta: Metadata**
> zotero_link:: {{pdfZoteroLink}}
> Authors:: {% for auth in authors.split(', ') -%} {%- if auth -%} [[people/{{auth}}|{{auth}}]], {% endif -%} {%- endfor%}
> Related:: {% for relation in relations -%} {%- if relation.citekey -%} [[{{relation.title}}]], {% endif -%} {%- endfor%}
> url:: {{url}}
> doi:: {{doi}}
> bibliography:: {{bibliography}}

---
## My Notes
{% persist "notes" %}

model::
techniques::
problems::
lbs::

{% endpersist %}