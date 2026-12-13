import {
	LEVEL,
	ProficiencyLevel,
	TechType,
	TYPES,
} from '~components/TechCatalogue/TechCatalogue.types';
import ImgCursor from '~images/icons/software-icons/cursor.jpg';
import ImgActionScript from '~images/icons/tech-icons/action-script.jpg';
import ImgAmp from '~images/icons/tech-icons/amp-bind.jpg';
import ImgAngularJs from '~images/icons/tech-icons/angular-js.jpg';
import ImgClaudeCode from '~images/icons/tech-icons/claude-code.jpg';
import ImgCoffeeScript from '~images/icons/tech-icons/coffee-script.jpg';
import ImgCss from '~images/icons/tech-icons/css.jpg';
import ImgCypress from '~images/icons/tech-icons/cypress.jpg';
import ImgDjango from '~images/icons/tech-icons/django.jpg';
import ImgExpress from '~images/icons/tech-icons/express.jpg';
import ImgFirebase from '~images/icons/tech-icons/firebase.jpg';
import ImgFirestore from '~images/icons/tech-icons/firestore.jpg';
import ImgGithub from '~images/icons/tech-icons/github.jpg';
import ImgGraphQl from '~images/icons/tech-icons/graphql.jpg';
import ImgGrunt from '~images/icons/tech-icons/grunt.jpg';
import ImgHandlebarsJs from '~images/icons/tech-icons/handlebars-js.jpg';
import ImgHtml from '~images/icons/tech-icons/html.jpg';
import ImgJavascript from '~images/icons/tech-icons/javascript.jpg';
import ImgJest from '~images/icons/tech-icons/jest.jpg';
import ImgJquery from '~images/icons/tech-icons/jquery.jpg';
import ImgLessCss from '~images/icons/tech-icons/less-css.jpg';
import ImgNodeJs from '~images/icons/tech-icons/node-js.jpg';
import ImgPhpMyAdmin from '~images/icons/tech-icons/php-my-admin.jpg';
import ImgPhp from '~images/icons/tech-icons/php.jpg';
import ImgPostgresql from '~images/icons/tech-icons/postgresql.jpg';
import ImgPython from '~images/icons/tech-icons/python.jpg';
import ImgReactJs from '~images/icons/tech-icons/react-js.jpg';
import ImgReactNative from '~images/icons/tech-icons/react-native.jpg';
import ImgRedux from '~images/icons/tech-icons/redux.jpg';
import ImgRubyOnRails from '~images/icons/tech-icons/ruby-on-rails.jpg';
import ImgRuby from '~images/icons/tech-icons/ruby.jpg';
import ImgScss from '~images/icons/tech-icons/sass.jpg';
import ImgSql from '~images/icons/tech-icons/sql.jpg';
import ImgStorybook from '~images/icons/tech-icons/storybook.jpg';
import ImgStripe from '~images/icons/tech-icons/stripe.jpg';
import ImgSvelte from '~images/icons/tech-icons/svelte.jpg';
import ImgTailwindCss from '~images/icons/tech-icons/tailwind-css.jpg';
import ImgTypescript from '~images/icons/tech-icons/typescript.jpg';
import ImgVite from '~images/icons/tech-icons/vite.jpg';
import ImgVitest from '~images/icons/tech-icons/vitest.jpg';
import ImgWebpack from '~images/icons/tech-icons/webpack.jpg';
import ImgWooCommerce from '~images/icons/tech-icons/woo-commerce.jpg';
import ImgWordpress from '~images/icons/tech-icons/wordpress.jpg';

export const ACTION_SCRIPT = 'ACTION_SCRIPT';
export const AMP = 'AMP';
export const ANGULAR_JS = 'ANGULAR_JS';
export const CLAUDE_CODE = 'CLAUDE_CODE';
export const COFFEE_SCRIPT = 'COFFEE_SCRIPT';
export const CSS = 'CSS';
export const CURSOR_AI = 'CURSOR_AI';
export const CYPRESS = 'CYPRESS';
export const DJANGO = 'DJANGO';
export const EXPRESS = 'EXPRESS';
export const FIREBASE = 'FIREBASE';
export const FIRESTORE = 'FIRESTORE';
export const GITHUB = 'GITHUB';
export const GRAPHQL = 'GRAPHQL';
export const GRUNT = 'GRUNT';
export const HANDLEBARS_JS = 'HANDLEBARS_JS';
export const HTML = 'HTML';
export const JAVASCRIPT = 'JAVASCRIPT';
export const JEST = 'JEST';
export const JQUERY = 'JQUERY';
export const LESS_CSS = 'LESS_CSS';
export const NODE_JS = 'NODE_JS';
export const PHP = 'PHP';
export const PHP_MY_ADMIN = 'PHP_MY_ADMIN';
export const POSTGRESQL = 'POSTGRESQL';
export const PYTHON = 'PYTHON';
export const REACT_JS = 'REACT_JS';
export const REACT_NATIVE = 'REACT_NATIVE';
export const REDUX = 'REDUX';
export const RUBY = 'RUBY';
export const RUBY_ON_RAILS = 'RUBY_ON_RAILS';
export const SCSS = 'SCSS';
export const SQL = 'SQL';
export const STRIPE = 'STRIPE';
export const STORYBOOK = 'STORYBOOK';
export const SVELTE = 'SVELTE';
export const TAILWIND_CSS = 'TAILWIND_CSS';
export const TYPESCRIPT = 'TYPESCRIPT';
export const VITE = 'VITE';
export const VITEST = 'VITEST';
export const WEBPACK = 'WEBPACK';
export const WOO_COMMERCE = 'WOO_COMMERCE';
export const WORDPRESS = 'WORDPRESS';

type TechInfo = {
	image: string;
	label: string;
	legacy?: boolean;
	level?: ProficiencyLevel;
	type: TechType;
};

export const TECH: Record<string, TechInfo> = {
	ACTION_SCRIPT: {
		image: ImgActionScript,
		label: 'Action Script',
		legacy: true,
		type: TYPES.FRONTEND,
	},
	AMP: { image: ImgAmp, label: 'AMP', type: TYPES.FRONTEND },
	ANGULAR_JS: {
		image: ImgAngularJs,
		label: 'Angular JS',
		type: TYPES.FRONTEND,
	},
	CLAUDE_CODE: { image: ImgClaudeCode, label: 'Claude Code', type: TYPES.AI },
	COFFEE_SCRIPT: {
		image: ImgCoffeeScript,
		label: 'Coffee Script',
		type: TYPES.FRONTEND,
	},
	CSS: {
		image: ImgCss,
		label: 'CSS',
		level: LEVEL.EXPERT,
		type: TYPES.FRONTEND,
	},
	CURSOR_AI: { image: ImgCursor, label: 'Cursor AI', type: TYPES.AI },
	CYPRESS: {
		image: ImgCypress,
		label: 'Cypress',
		level: LEVEL.NOVICE,
		type: TYPES.TOOL,
	},
	DJANGO: {
		image: ImgDjango,
		label: 'Django',
		level: LEVEL.NOVICE,
		type: TYPES.BACKEND,
	},
	EXPRESS: { image: ImgExpress, label: 'Express', type: TYPES.BACKEND },
	FIREBASE: { image: ImgFirebase, label: 'Firebase', type: TYPES.BACKEND },
	FIRESTORE: {
		image: ImgFirestore,
		label: 'Cloud Firestore',
		type: TYPES.BACKEND,
	},
	GITHUB: {
		image: ImgGithub,
		label: 'GitHub',
		level: LEVEL.ADVANCED,
		type: TYPES.TOOL,
	},
	GRAPHQL: {
		image: ImgGraphQl,
		label: 'GraphQL',
		level: LEVEL.NOVICE,
		type: TYPES.BACKEND,
	},
	GRUNT: { image: ImgGrunt, label: 'Grunt', type: TYPES.TOOL },
	HANDLEBARS_JS: {
		image: ImgHandlebarsJs,
		label: 'Handlebars JS',
		type: TYPES.BACKEND,
	},
	HTML: {
		image: ImgHtml,
		label: 'HTML',
		level: LEVEL.EXPERT,
		type: TYPES.FRONTEND,
	},
	JAVASCRIPT: {
		image: ImgJavascript,
		label: 'Javascript',
		level: LEVEL.EXPERT,
		type: TYPES.FRONTEND,
	},
	JEST: {
		image: ImgJest,
		label: 'Jest',
		level: LEVEL.EXPERT,
		type: TYPES.FRONTEND,
	},
	JQUERY: {
		image: ImgJquery,
		label: 'jQuery',
		legacy: true,
		type: TYPES.FRONTEND,
	},
	LESS_CSS: { image: ImgLessCss, label: 'LESS CSS', type: TYPES.FRONTEND },
	NODE_JS: { image: ImgNodeJs, label: 'Node JS', type: TYPES.BACKEND },
	PHP: { image: ImgPhp, label: 'PHP', type: TYPES.BACKEND },
	PHP_MY_ADMIN: {
		image: ImgPhpMyAdmin,
		label: 'phpMyAdmin',
		type: TYPES.TOOL,
	},
	POSTGRESQL: {
		image: ImgPostgresql,
		label: 'PostgreSQL',
		type: TYPES.BACKEND,
	},
	PYTHON: {
		image: ImgPython,
		label: 'Python',
		level: LEVEL.NOVICE,
		type: TYPES.BACKEND,
	},
	REACT_JS: {
		image: ImgReactJs,
		label: 'React JS',
		level: LEVEL.EXPERT,
		type: TYPES.FRONTEND,
	},
	REACT_NATIVE: {
		image: ImgReactNative,
		label: 'React Native',
		level: LEVEL.ADVANCED,
		type: TYPES.FRONTEND,
	},
	REDUX: {
		image: ImgRedux,
		label: 'Redux',
		level: LEVEL.EXPERT,
		type: TYPES.FRONTEND,
	},
	RUBY: {
		image: ImgRuby,
		label: 'Ruby',
		level: LEVEL.NOVICE,
		type: TYPES.BACKEND,
	},
	RUBY_ON_RAILS: {
		image: ImgRubyOnRails,
		label: 'Ruby on Rails',
		level: LEVEL.NOVICE,
		type: TYPES.BACKEND,
	},
	SCSS: {
		image: ImgScss,
		label: 'SCSS',
		level: LEVEL.EXPERT,
		type: TYPES.FRONTEND,
	},
	SQL: { image: ImgSql, label: 'SQL', type: TYPES.BACKEND },
	STORYBOOK: { image: ImgStorybook, label: 'Storybook', type: TYPES.TOOL },
	STRIPE: { image: ImgStripe, label: 'Stripe', type: TYPES.INTEGRATIONS },
	SVELTE: {
		image: ImgSvelte,
		label: 'Svelte',
		level: LEVEL.NOVICE,
		type: TYPES.FRONTEND,
	},
	TAILWIND_CSS: {
		image: ImgTailwindCss,
		label: 'Tailwind CSS',
		type: TYPES.FRONTEND,
	},
	TYPESCRIPT: {
		image: ImgTypescript,
		label: 'Typescript',
		level: LEVEL.EXPERT,
		type: TYPES.FRONTEND,
	},
	VITE: { image: ImgVite, label: 'Vite', type: TYPES.TOOL },
	VITEST: { image: ImgVitest, label: 'Vitest', type: TYPES.FRONTEND },
	WEBPACK: { image: ImgWebpack, label: 'Webpack', type: TYPES.TOOL },
	WOO_COMMERCE: {
		image: ImgWooCommerce,
		label: 'Woo Commerce',
		type: TYPES.INTEGRATIONS,
	},
	WORDPRESS: { image: ImgWordpress, label: 'Wordpress', type: TYPES.CMS },
};

export type TechKey = keyof typeof TECH;

export type TechFilterType = TechKey | null | 'all' | 'null';
