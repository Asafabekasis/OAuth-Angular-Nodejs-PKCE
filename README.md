PKCE Token Rotation & Two-Step Client Validation

In this architecture, PKCE gives me a two-step client validation flow (public token → secure verifier token), but the real security boost comes from the OAuth layer.
Because the authentication happens on the server, not on the client, the entire process becomes much safer.

This is how I personally explain the fallback flow and why we create two tokens.
In my fallback client flow, the frontend creates two different tokens:

A short-lived public token
This token is generated on the client side and is used only to start the flow.
It doesn’t expose anything sensitive and it allows the client to safely trigger the authentication process without storing any private keys.

A second secure token (verifier-based)
This is the token we actually trust.
It’s based on a verifier/challenge mechanism (similar to PKCE), so even if someone intercepts the first token, they still can’t generate this one.
The second token proves that the request originated from the same client, and the server validates it before issuing the final session/authorization.

The idea:
The first token is basically a trigger or identifier for the flow.
The second token is the trust layer that prevents replay attacks, spoofing, or token theft.

So even if the fallback client can’t rely on cookies or secure storage, we still maintain a safe two-step validation.
