import ImgClaudeCode from '~images/interests/claude-code.jpg';
import ImgFirebase from '~images/interests/firebase.jpg';
import ImgReactNative from '~images/interests/react-native.jpg';

export type InterestItem = {
	desc: string[];
	img: string;
	title: string;
};

export const CURRENT_TECH_INTERESTS: InterestItem[] = [
	{
		title: 'AI-Assisted Development with Claude',
		desc: [
			"Claude is a vital part of my development workflow. It accelerates boilerplate, assists with debugging, and helps explore architectural decisions. Through this, I'm learning to collaborate effectively with AI tooling, including Claude Code.",
			'Beyond just writing code faster, it’s been a great experience learning how to collaborate effectively with next-gen AI tooling, including Claude Code, to stay sharp and efficient.',
		],
		img: ImgClaudeCode,
	},
	{
		title: 'React Native',
		desc: [
			'What I love about React Native is that I can dive right into building actual iOS and Android apps using the exact same React skills I already use on the web. Rather than running in a browser, my code renders real native UI components. That means my apps actually look and feel like they belong on your phone.',
			'As a web developer with a passion for building things outside of work, React Native was a natural next step. I learned it by doing, building my Hoki Skateboards app and shipping it to both the Apple App Store and Google Play Store.',
		],
		img: ImgReactNative,
	},
	{
		title: 'Firebase',
		desc: [
			'Honestly, I was pretty hyped to dive into a document database for this project. Since I was working with simple JSON data, storing documents in their natural format without worrying about strict schemas or painful migrations was amazing. It has been nice to just build and iterate fast without the SQL overhead.',
			'As someone who primarily lives on the front end, Firebase fills a meaningful gap. It lets me build full-featured apps independently, handling the backend complexity so I can stay focused on the experience. It pairs naturally with both React and React Native.',
		],
		img: ImgFirebase,
	},
];
