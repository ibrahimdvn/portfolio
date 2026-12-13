UPDATE site_content
SET content_json = jsonb_set(content_json, '{podcasts}', '[]'::jsonb, true)
WHERE NOT (content_json ? 'podcasts');
