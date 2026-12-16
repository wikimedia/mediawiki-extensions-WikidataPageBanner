'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );

module.exports = defineConfig( [
	globalIgnores( [
		// Build
		'vendor/',

		// Language files written automatically by TranslateWiki
		'**/i18n/**/*.json',
		'!**/i18n/**/en.json',
		'!**/i18n/**/qqq.json'
	] ),

	// Gruntfile.js, etc.
	{
		ignores: [ 'resources/**', 'tests/qunit/**' ],
		extends: [ wikimedia( 'server' ) ]
	},

	// Code which runs in MediaWiki
	{
		files: [ 'resources/**' ],
		extends: [ wikimedia( 'client', 'jquery', 'mediawiki' ) ],
		rules: {
			'no-jquery/no-class-state': 'warn',
			'no-jquery/no-global-selector': 'warn'
		}
	},

	// QUnit tests
	{
		files: [ 'tests/qunit/**' ],
		extends: [ wikimedia( 'mediawiki/qunit' ) ],
		rules: {
			'no-jquery/no-constructor-attributes': 'warn'
		}
	}
] );
