# API specification

`POST /api/analyze` accepts a title, description and optional existing complaint summaries. It returns category, summary, severity, department, duplicate candidates and a method of `rules` or `provider`. Invalid inputs return HTTP 400. Provider failures use the explicitly labelled rules result. Demo complaint operations use the browser repository and do not imply remote persistence.
