---
title: "Jira integration"
description: "Connect Bugsee to Jira Cloud (OAuth 2.0 or a personal token) or Jira Server / Data Center (basic authentication or OAuth 1.0a), with extensive custom recipe examples for labels, components, priorities, and custom fields."
sidebar_position: 14
slug: "/integrations/providers/jira"
---

## Authentication

### Supported authentication methods

The first step of the integration wizard asks where your Jira is hosted: _"Cloud-based"_ (`<domain>.atlassian.net`) or _"On-premise"_ (Jira Server / Data Center). The authentication methods offered depend on that choice:

| Method | Jira Cloud | Jira Server / Data Center |
|---|---|---|
| [OAuth 2.0](#oauth-20) | ✓ (recommended) | — |
| [Personal token](#personal-token) | ✓ | — |
| [Basic authentication](#basic-authentication) | — | ✓ |
| [OAuth 1.0a](#oauth-10a) | Deprecated by Atlassian, for existing application links | ✓ |

### OAuth 2.0

Recommended for Jira Cloud. Nothing has to be configured in Jira.

Start the Jira integration wizard, select _"Cloud-based"_, then _"OAuth 2.0"_. Click _"Next"_.

A popup opens: sign in to Jira and grant Bugsee permission to read and create issues. You are returned to the wizard when it is done. If nothing opens, check that your browser is not blocking popups for the Bugsee dashboard.

If your Atlassian account has access to more than one Jira site, the wizard then asks you to choose the site Bugsee should file issues into.


### Personal token

Navigate to your [Atlassian account security settings](https://id.atlassian.com/manage-profile/security). From there, in _"API token"_ section, click _"Create and manage API tokens"_.

![Atlassian account settings](wz_step1_token.png)

Click _"Create API token"_ to create new token for Bugsee.

![Click create new API token](wz_step2_token.png)

Specify _"Bugsee"_ (or whatever makes sense for you) for _"Label"_ field and click _"Create"_.

![Specify label](wz_step3_token.png)

Your API token is now generated. Store it somewhere as it will not visible to you once you close the _"Your new API token"_ popup. Either click _"Copy"_ or eye icon to view it and copy it manually.

![Copy token](wz_step4_token.png)

Now, as we have obtained the API token, it's time to setup Jira integration in Bugsee.

Bring up the Jira integration wizard. Select _"Cloud-based"_, then _"Personal token"_. Click _"Next"_.

![Select personal token authentication](wz_step5_token.png)

Provide your Jira host, your username (the email of your Atlassian account) and the personal token obtained in the steps above.

![Provide authentication info](wz_step6_token.png)

:::warning
From March 1, 2027, Atlassian automatically revokes personal API tokens that have not made a successful API call in 90 days. If your project files Jira issues rarely, the token can expire between issues. Bugsee then marks the integration as broken. To fix it, create a new API token and enter it with _"Update credentials / authenticate"_ in the integration's menu.

[OAuth 2.0](#oauth-20) connections are not affected, which makes OAuth 2.0 the better choice for Jira Cloud.
:::

### Basic authentication

Jira Server and Data Center only. Bugsee signs in with the username and password of a Jira user; the credentials are encrypted at rest and in transit.

:::info
Consider creating a dedicated Jira user for Bugsee, with access limited to the projects you integrate.
:::

Start the Jira integration wizard, select _"On-premise"_, then _"Basic authentication"_. Click _"Next"_.

Provide the host of your Jira instance, and the username and password of the Jira user Bugsee should act as. The host is either a fully qualified URL, used as is, or a hostname, to which Bugsee adds HTTPS and port 443.

### OAuth 1.0a

Use OAuth 1.0a with Jira Server and Data Center when basic authentication is not an option. On Jira Cloud, Atlassian deprecated it in favor of [OAuth 2.0](#oauth-20); the wizard still offers it there for existing application links.

Before we can start configuring integration in Bugsee, your Jira instance need to be tuned a bit.

Click the _"Cog"_ icon to bring up the settings pane:

![Open settings](cog_icon.png)

Click _"Products"_:

![Navigate to products](cog_products.png)

Switch to the _"Application links"_ section in the left pane:

![Open application links](products_applinks.png)

And then click _"Create link"_:

![Create new link](new_link_button.png)

In the newly presented dialog window, put Bugsee URL into "Application URL" field. Use the following URL:

```
https://app.bugsee.com
```

![Enter new link URL](app_links_2.png)

Click _"Continue"_:

![Configure application URL](app_link_url_2.png)

Ignore the warning and click "Continue". Jira will bring you next dialog:

![Link applications](app_link_name_2.png)

Fill application name field with the value that uniquely identifies Bugsee integration. Also don't forget to check "Create incoming link". When done click "Continue".

Finally, you will see the following dialog:

![Link application keys](app_link_keys_2.png)

Supply Bugsee for both Consumer Name and Consumer Key and paste the following into public key:

```
-----BEGIN PUBLIC KEY-----
MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCm9MCEVvMRwTGC+9lNrmWWhD03
UnSIPsxrLVVak700hZaV+hUgM8d7vNxx+C5640eFqHNOaba5FuveXr7JTXM9lCDf
te4pqldj59/lELQjjS9Y6uRk33TlJfJhDrUncNjMmYU0oviciLf29bobRDVa9aYb
VLy6zImCFbJfPz1qbwIDAQAB
-----END PUBLIC KEY-----
```

Now, when you've prepared your Jira instance, let's configure integration in Bugsee.

Start Bugsee integration wizard, select your hosting type, then _"OAuth 1.0a"_. Click _Next_.

![Select OAuth](wz_step1_oauth.png)

Skip instructional steps. Provide valid URL to your Jira (if you're using Jira Cloud, then it will be ```https://<domain>.atlassian.net```) and click _"Next"_.

![Select OAuth](wz_step2_oauth.png)

You will be presented with dialog asking you to grant Bugsee permissions. Click _Allow_ to allow Bugsee access your Jira.

![OAuth Grant](oauth_grant.png)

After completing this step, another screen will appear and will present you with a verification code. Copy the code, close the window.

![Verification code](oauth_code.png)

Paste the code you copied in previous step. Click _"Next"_.

![Paste code](wz_step3_oauth.png)


## Configuration

There are no specific configuration steps for Jira. Refer to <a href="/integrations/configuration/">configuration</a> section for description about generic steps.


## Custom recipes

Jira is very customizable, fields can be made mandatory, new fields can be added, issue types, priorities and other default types can be changed. Bugsee can accommodate all these customizations with the help of [custom recipes](/integrations/recipes/recipes/). This section provides a few examples of using custom recipes specifically with Jira. For basic introduction, refer to custom recipe [documentation](/integrations/recipes/recipes/).

Some fields in sent to Jira, require specifying _accountId_ field. You can find it by navigating to your Jira's _People_ section: ```https://<your-sub-domain>.atlassian.net/people```. From there, select the user you want to get accountId for and URL in browser will change to something like: ```https://<your-sub-domain>.atlassian.net/people/123456:44448ae7-90ce-4e62-bfda-e88abcde5555```. The last segment of URL, after "people/" is accountId, which in this particular case is ```123456:44448ae7-90ce-4e62-bfda-e88abcde5555```.

### Setting labels field

By default Bugsee creates and updates Jira issues with Bugsee issue _labels_. But _labels_ list can be overridden inside your custom recipe. For example you can add some new _label_ to existing ones (the 'label' field should added to the appropriate screen):

```javascript
function create(context) {
	// ....

    return {
    	// ...
    	labels: [...issue.labels, "My awesome label"]
    };
}

function update(context, changes) {
	const result = {};
	// ...
    
    if (changes.labels) {
        result.labels = [...changes.labels.to, "My awesome label"];
    }

	return {
        issue: {
            custom: {}
        },
        changes: result
    };
}
```

### Setting components field

```javascript
function create(context) {
	// ....

    return {
    	// ...
    	custom: {
    		// This example sets component by its ID
    		components: [{id: "12345"}]
    	}
    };
}
```

### Setting default priority for crashes

```javascript
function create(context) {
	const issue = context.issue;

    return {
    	// ...
    	custom: {
    		// Lets override the priority only for crashes and leave it untouched otherwise 
    		priority: (issue.type == 'crash') ? { id: "12345" } : undefined
    	}
    };
}
```

### Changing issue type for crashes

```javascript
function create(context) {
	const issue = context.issue;

    return {
    	// ...
    	custom: {
    		// Lets override the issuetype only for crashes and leave it untouched otherwise 
    		issuetype: (issue.type == 'crash') ? { id: "12345" } : undefined
    	}
    };
}
```

### Changing default reporter for an issue

User who has configured integration should have the rights to change the reporter (for example, the user is included in the 'Administrators' group). Also make sure that the 'reporter' field is added to the appropriate screen (which is used for new issues). 

```javascript
function create(context) {
	const issue = context.issue;

    return {
    	// ...
    	custom: {
    		reporter: (issue.type === 'crash') ? { accountId: "123456:44448ae7-90ce-4e62-bfda-e88abcde5555" } : { accountId: "654321:44448ae7-90ce-4e62-bfda-e88abcde2222" }
    	}
    };
}
```

### Changing default assignee for an issue

```javascript
function create(context) {
	const issue = context.issue;

    return {
    	// ...
    	custom: {
    		assignee: (issue.type === 'crash') ? { accountId: "123456:44448ae7-90ce-4e62-bfda-e88abcde5555" } : { accountId: "654321:44448ae7-90ce-4e62-bfda-e88abcde2222" }
    	}
    };
}
```

### Setting watchers for an issue

It requires the **Allow users to watch issues** option to be ON. This option is set in General configuration for Jira. See [Configuring Jira application options](https://confluence.atlassian.com/x/uYXKM) for details.

Permissions required:

- _Browse projects_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.
- If [issue-level security](https://confluence.atlassian.com/x/J4lKLg) is configured, issue-level security permission to view the issue.
- To add users other than themselves to the watchlist, _Manage watcher list_ [project permission](https://confluence.atlassian.com/x/yodKLg) for the project that the issue is in.

You can provide a list of account IDs to add them as watchers to created issue.

```javascript
function create(context) {
	const issue = context.issue;

    return {
    	// ...
    	custom: {
    		watchers: [
				"123456:44448ae7-90ce-4e62-bfda-e88abcde5555",
				"654321:44448ae7-90ce-4e62-bfda-e88abcde2222"
			]
    	}
    };
}
```

### Setting version for an issue

```javascript
function create(context) {
	const issue = context.issue;
	const app = context.app;

    return {
    	// ...
    	custom: {
    		// We use default Jira versions field, which is an array of available version in Jira.
    		// Important: This assumes the version with that name is already created in Jira prior to first issue
    		// being reported, otherwise integration will break.
            versions : [ 
                {
                    name : app.version
                }
            ],
            // To store the build number, we have a custom field created in Jira, so lets store it there
            customfield_10308 : app.build
    	}
    };
}
```

### Setting custom fields values

```javascript
function create(context) {
	const issue = context.issue;
	const app = context.app;

    return {
    	// ...
    	custom: {
			// Notice, that depending on the custom field type, you have to pass
			// value as raw value or an object with the required field (value, id,
			// etc.)

            customfield_10408 : "value1",
			customfield_10409 : { value: "value2" },
			customfield_10410 : { id: "value3" }
    	}
    };
}
```
