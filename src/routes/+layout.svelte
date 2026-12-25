<script>
	import './layout.css';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import favicon from '#lib/assets/favicon.svg';
	import * as Sidebar from '#lib/components/ui/sidebar/index.js';
	import { Separator } from '#lib/components/ui/separator/index.js';
	import House from '@lucide/svelte/icons/house';
	import Users from '@lucide/svelte/icons/users';
	import Settings from '@lucide/svelte/icons/settings';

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
		<div class="flex items-center gap-2">
			<Sidebar.Trigger />
			<Separator orientation="vertical" class="h-4 self-center" />
			<span class="text-base font-semibold">PowerMan 后台管理</span>
		</div>
		<span class="text-sm text-muted-foreground">管理员</span>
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
