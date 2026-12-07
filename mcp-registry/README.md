# Halliard in the official MCP Registry

`server.json` lists Halliard's hosted connector (`https://client.halliardmedia.com/mcp`) in the official MCP Registry, https://registry.modelcontextprotocol.io, as `com.halliardmedia/halliard`. Many MCP directories copy their listings from this registry.

The registry proves we own `halliardmedia.com` with a **DNS TXT record**, not a file on the website. It doesn't follow redirects, and `halliardmedia.com` redirects to `www.`, so the website-file method would fail.

## Signing key

The Ed25519 private key that signs our publishes is **not in this repo**. It's at:

```
~/.config/mcp-registry/halliardmedia-ed25519.pem
```

(It's on Matthew's Mac, readable only by that user.) Back it up somewhere safe, such as a password manager. If it's lost, make a new key and replace the TXT record below.

## Publishing, one time

1. **Add the TXT record** at Namecheap (Domain List → halliardmedia.com → Advanced DNS → Add new record). The existing SPF TXT record stays.

   | Type | Host | Value |
   |---|---|---|
   | TXT | `@` | `v=MCPv1; k=ed25519; p=u2k2hCKJW2XPeFLt5evmOUYn6txpB2LSsrHK0C6bmXA=` |

   Check it's live (usually a few minutes):

   ```bash
   dig +short TXT halliardmedia.com
   ```

2. **Install the publisher:**

   ```bash
   brew install mcp-publisher
   ```

3. **Log in with the key.** This reads the key from the file without printing it:

   ```bash
   mcp-publisher login dns --domain halliardmedia.com --private-key "$(/opt/homebrew/opt/openssl@3/bin/openssl pkey -in ~/.config/mcp-registry/halliardmedia-ed25519.pem -noout -text | grep -A3 'priv:' | tail -n +2 | tr -d ' :\n')"
   ```

4. **Publish** from this folder:

   ```bash
   cd mcp-registry && mcp-publisher publish
   ```

5. **Check it's listed:**

   ```bash
   curl -s "https://registry.modelcontextprotocol.io/v0.1/servers?search=com.halliardmedia/halliard"
   ```

## Updating the listing

Change `server.json`, bump `version` (for example to `1.0.1`; ranges like `^1.0` are rejected), then repeat steps 3 and 4. Keep `description` under 100 characters.
