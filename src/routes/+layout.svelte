<script>
	import './layout.css';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import favicon from '#lib/assets/favicon.svg';
	import { theme, THEME_COLORS } from '#lib/theme.svelte.js';
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import House from '@lucide/svelte/icons/house';
	import Users from '@lucide/svelte/icons/users';
	import Settings from '@lucide/svelte/icons/settings';
	import Zap from '@lucide/svelte/icons/zap';
	import Sun from '@lucide/svelte/icons/sun';
	import Moon from '@lucide/svelte/icons/moon';

	/** @type {{ children: import('svelte').Snippet }} */
	let { children } = $props();

	/** @type {Array<{ label: string; path: '/' | '/users' | '/settings'; icon: typeof House }>} */
	const menus = [
		{ label: '首页', path: '/', icon: House },
		{ label: '用户', path: '/users', icon: Users },
		{ label: '设置', path: '/settings', icon: Settings }
	];

	/** @param {'/' | '/users' | '/settings'} path */
	function isActive(path) {
		const target = resolve(path);
		return path === '/' ? page.url.pathname === target : page.url.pathname.startsWith(target);
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>PowerMan 后台管理</title>
</svelte:head>

<Sidebar.Provider class="flex-col">
	<!-- 顶部导航栏 -->
	<header
		class="sticky top-0 z-20 flex h-14 w-full shrink-0 items-center justify-between border-b bg-background px-4"
	>
		<div class="flex items-center gap-2.5">
			<Sidebar.Trigger />
			<Separator orientation="vertical" class="h-4 self-center" />
			<span
				class="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground"
			>
				<Zap class="size-4" />
			</span>
			<span class="text-base font-semibold">PowerMan 后台管理</span>
		</div>

		<div class="flex items-center gap-2">
			<!-- 主题换色 -->
			<div class="flex items-center gap-1.5 rounded-full border bg-muted/50 px-2 py-1">
				{#each THEME_COLORS as item (item.id)}
					<button
						type="button"
						title={item.label}
						aria-label={`切换到${item.label}主题`}
						aria-pressed={theme.color === item.id}
						onclick={() => theme.setColor(item.id)}
						class={[
							'size-4 rounded-full transition-transform hover:scale-110',
							item.dot,
							theme.color === item.id && 'ring-2 ring-ring ring-offset-2 ring-offset-background'
						]}
					></button>
				{/each}
			</div>

			<!-- 明暗切换 -->
			<Button
				variant="ghost"
				size="icon-sm"
				aria-label={theme.dark ? '切换到浅色模式' : '切换到深色模式'}
				onclick={theme.toggleDark}
			>
				{#if theme.dark}
					<Sun class="size-4" />
				{:else}
					<Moon class="size-4" />
				{/if}
			</Button>

			<Separator orientation="vertical" class="h-4 self-center" />
			<span class="text-sm text-muted-foreground">管理员</span>
		</div>
	</header>

	<!-- 下方主体：左侧边栏 + 右侧内容区 -->
	<div class="flex flex-1">
		<!-- 侧边栏 -->
		<Sidebar.Root collapsible="icon" class="md:top-14 md:h-[calc(100svh-3.5rem)]">
			<Sidebar.Content>
				<Sidebar.Group>
					<Sidebar.GroupLabel>菜单</Sidebar.GroupLabel>
					<Sidebar.GroupContent>
						<Sidebar.Menu>
							{#each menus as item (item.path)}
								<Sidebar.MenuItem>
									<Sidebar.MenuButton isActive={isActive(item.path)} tooltipContent={item.label}>
										{#snippet child({ props })}
											<a href={resolve(item.path)} {...props}>
												<item.icon />
												<span>{item.label}</span>
											</a>
										{/snippet}
									</Sidebar.MenuButton>
								</Sidebar.MenuItem>
							{/each}
						</Sidebar.Menu>
					</Sidebar.GroupContent>
				</Sidebar.Group>
			</Sidebar.Content>
		</Sidebar.Root>

		<!-- 当前页面内容 -->
		<Sidebar.Inset class="min-w-0 p-6">
			{@render children()}
		</Sidebar.Inset>
	</div>
</Sidebar.Provider>
