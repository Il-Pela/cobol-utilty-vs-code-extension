# COBOL Align PIC

COBOL Align PIC is a Visual Studio Code extension that aligns PIC clauses in COBOL copybooks and data declarations.

It is intended for quick cleanup of uneven spacing so COBOL field definitions are easier to read and review.

## Features

- Aligns PIC clauses vertically across selected lines
- Aligns the whole file when no text is selected
- Leaves non-matching lines unchanged
- Adds a Command Palette command: Align COBOL PIC Clauses
- Adds a keyboard shortcut: Ctrl+Alt+L

## Example

Before:

```cobol
01 CUSTOMER-ID PIC 9(5).
01 CUSTOMER-NAME      PIC X(30).
01 CUSTOMER-BALANCE PIC 9(7)V99.
```

After:

```cobol
01 CUSTOMER-ID       PIC 9(5).
01 CUSTOMER-NAME     PIC X(30).
01 CUSTOMER-BALANCE  PIC 9(7)V99.
```

## Usage

1. Open a COBOL source file or copybook in VS Code.
2. Select the lines you want to align.
3. Open the Command Palette and run Align COBOL PIC Clauses.

If no text is selected, the extension aligns all lines in the active document.

## Command

- Title: Align COBOL PIC Clauses
- Command ID: cobol-align-pic.align

## Keyboard Shortcut

- Ctrl+Alt+L

## Installation

### Install from VSIX

If you received the extension as a `.vsix` file:

1. Open the Extensions view in VS Code.
2. Select the `...` menu in the top-right corner.
3. Choose Install from VSIX...
4. Pick the `.vsix` file.

### Build and Package

From the project root:

```bash
npm install
npm run package
npx @vscode/vsce package
```

This creates a `.vsix` file that can be shared with other users.

## Requirements

There are no special runtime dependencies or settings required.

## Known Limitations

- Alignment is based on text matching around the PIC clause rather than a full COBOL parser.
- Unusual formatting styles may need manual adjustment after alignment.
- Only lines containing a PIC clause are reformatted.

## Release Notes

### 0.0.1

- Initial release
- Added alignment for COBOL PIC clauses in the current selection or the whole document
