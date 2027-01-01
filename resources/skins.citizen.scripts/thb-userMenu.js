/**
 * [THBWiki] 登录用户在 Citizen 用户菜单按钮上显示头像。
 *
 * 用户菜单按钮由 templates/UserMenu.mustache 渲染，默认是通用的
 * userAvatar 图标（.citizen-ui-icon）。登录状态下把它换成站点
 * 头像（wgAvatarConfig，来自 AnalyzePage / FlowThread 配置）。
 */
( function () {
	/**
	 * @return {string|null} 头像 URL；匿名或缺少配置时返回 null
	 */
	function getAvatarUrl() {
		const config = mw.config.get( 'wgAvatarConfig' );
		if ( !config || !config.Avatar ) {
			return null;
		}

		let userId = mw.user.getId();
		if ( !userId ) {
			userId = 'default';
		}

		return config.Avatar
			.replace( /\$\{userid\}/g, userId );
	}

	function init() {
		const icon = document.querySelector( '.citizen-userMenu .citizen-ui-icon' );
		if ( !icon ) {
			return;
		}
		const url = getAvatarUrl();
		if ( !url ) {
			return;
		}
		const img = document.createElement( 'img' );
		img.className = 'thb-useravatar';
		img.src = url;
		img.alt = '';
		img.width = 40;
		img.height = 40;
		icon.replaceWith( img );
	}

	if ( document.readyState === 'loading' ) {
		document.addEventListener( 'DOMContentLoaded', init );
	} else {
		init();
	}
}() );
