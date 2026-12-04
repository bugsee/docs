---
title: "monday.com integration"
description: "How to connect Bugsee with monday.com using a personal API token and configure issue reporting, including custom recipe examples for tags."
sidebar_position: 17
slug: "/integrations/providers/monday"
---

## Authentication

### Supported authentication methods

- [Personal token](#personal-token)


### Personal token

To proceed with this authentication type you need to obtain API token from monday.com. Steps below will instruct you how to do that.

![Copy token](admin_api_token.jpg)

Now, when you've obtained a token, let's configure integration in Bugsee.

Start the Bugsee integration wizard and paste the token into it. Click _"Next"_.

![Token enter](wz_step1_token.png)


## Configuration

When issues are pushed to monday.com, they must be bundled with proper reporter. You need to select user who will be set as reporter for all the issues coming from Bugsee

![Select reporter](wz_step1_config.png)


## Custom recipes

Bugsee can accommodate all these customizations with the help of [custom recipes](/integrations/recipes/recipes/). This section provides a few examples of using custom recipes specifically with monday.com. For basic introduction, refer to custom recipe [documentation](/integrations/recipes/recipes/).

### Setting tags field

By default Bugsee creates and updates monday.com items with Bugsee issue _labels_ as monday.com _tags_. But _labels_ list can be overridden inside your custom recipe. For example you can add some new _label_ (monday.com _tag_) to existing ones:

```javascript
function create(context) {
	// ....

    return {
    	// ...
    	labels: [...issue.labels, "My awesome tag"]
    };
}

function update(context, changes) {
	const result = {};
	// ...
    
    if (changes.labels) {
        result.labels = [...changes.labels.to, "My awesome tag"];
    }

	return {
        issue: {
            custom: {}
        },
        changes: result
    };
}
```
