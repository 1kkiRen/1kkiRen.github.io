import { encode as cl100k } from 'gpt-tokenizer/encoding/cl100k_base';
import { encode as o200k } from 'gpt-tokenizer/encoding/o200k_base';
import clRanks from 'gpt-tokenizer/bpeRanks/cl100k_base';
import oRanks from 'gpt-tokenizer/bpeRanks/o200k_base';

export type Piece = { id: number; text: string; bytes: boolean };
export type Comparison = { source: string; rows: Piece[][] };

function tokenize(source: string, encode: typeof cl100k, ranks: (string | number[])[]) {
	// Special-looking strings in a visitor's input are ordinary text.
	return encode(source, { disallowedSpecial: new Set() }).map((id) => {
		const raw = ranks[id];
		// UTF-8 characters can span several tokens. Keep each ID and show the actual bytes.
		return typeof raw === 'string'
			? { id, text: raw, bytes: false }
			: {
					id,
					text: raw.map((byte) => byte.toString(16).padStart(2, '0').toUpperCase()).join(' '),
					bytes: true
			  };
	});
}
self.onmessage = ({ data: source }: MessageEvent<string>) => {
	const result: Comparison = {
		source,
		rows: [tokenize(source, cl100k, clRanks), tokenize(source, o200k, oRanks)]
	};
	self.postMessage(result);
};
