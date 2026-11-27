# HintBubble

A GlassCard with the mascot on the left and a speech bubble on the right, for first-run guidance and gentle tips.

**Consumer provides** the hint text (one or two sentences, second person, friendly: "Chạm vào…"), a `mascot` image URL from the Mascot group matching the mood, and an `action`, usually an outline Button "Đã hiểu".

- One HintBubble per screen, at the top, dismissible. Remember dismissal per screen.
- Pick the pose by intent: `hangmi-wave` greets, `hangmi-think` explains, `hangmi-speak` for pronunciation, `hangmi-read` for reading, `hangmi-celebrate` for completion.
- The image is decorative (`alt=""`); the bubble has `role="note"`.
- In the calendar product, omit `mascot`: the calendar's voice is the paper itself.
