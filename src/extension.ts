import * as vscode from 'vscode';

export interface TargetLineRange {
    startLine: number;
    endLine: number;
}

export function alignPicLines(lines: string[]): string[] {
    let maxIndex = 0;

    const splitLines = lines.map(line => {
        const match = line.match(/^(.*?)(\s+PIC\s+.*)$/i);
        if (match) {
            const before = match[1].trimEnd();
            const after = match[2].trimStart();
            maxIndex = Math.max(maxIndex, before.length);
            return { before, after, original: line };
        }

        return { before: null, after: null, original: line };
    });

    return splitLines.map(line => {
        if (line.before !== null && line.after !== null) {
            const padding = ' '.repeat(maxIndex - line.before.length + 2);
            return line.before + padding + line.after;
        }

        return line.original;
    });
}

export function getTargetLineRange(
    documentLineCount: number,
    selection: Pick<vscode.Selection, 'isEmpty' | 'start' | 'end'>,
): TargetLineRange {
    if (selection.isEmpty) {
        return {
            startLine: 0,
            endLine: documentLineCount - 1,
        };
    }

    const endsAtLineStart = selection.end.character === 0 && selection.end.line > selection.start.line;
    const endLine = endsAtLineStart ? selection.end.line - 1 : selection.end.line;

    return {
        startLine: selection.start.line,
        endLine: Math.max(selection.start.line, endLine),
    };
}

export function activate(context: vscode.ExtensionContext) {

    let disposable = vscode.commands.registerCommand('cobol-align-pic.align', () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            return;
        }

        const document = editor.document;
        const selection = editor.selection;
        const targetRange = getTargetLineRange(document.lineCount, selection);

        const lines: string[] = [];

        for (let i = targetRange.startLine; i <= targetRange.endLine; i++) {
            lines.push(document.lineAt(i).text);
        }
        const newLines = alignPicLines(lines);

        // Replace text
        editor.edit(editBuilder => {
            const fullRange = new vscode.Range(
                targetRange.startLine,
                0,
                targetRange.endLine,
                document.lineAt(targetRange.endLine).text.length
            );

            editBuilder.replace(fullRange, newLines.join('\n'));
        });
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}