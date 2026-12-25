<script>
	import * as Card from '#lib/components/ui/card/index.js';
	import Users from '@lucide/svelte/icons/users';
	import Activity from '@lucide/svelte/icons/activity';
	import ShieldCheck from '@lucide/svelte/icons/shield-check';

	const stats = [
		{ title: '用户总数', value: '128', desc: '较上周 +12%', icon: Users },
		{ title: '今日活跃', value: '42', desc: '在线状态良好', icon: Activity },
		{ title: '系统状态', value: '正常', desc: '所有服务运行中', icon: ShieldCheck }
	];
</script>

<div class="space-y-6">
	<div>
		<h1 class="text-2xl font-semibold">首页</h1>
		<p class="mt-1 text-sm text-muted-foreground">欢迎来到后台管理系统。</p>
	</div>

	<div class="grid gap-4 sm:grid-cols-3">
		{#each stats as item (item.title)}
			<Card.Root>
				<Card.Header>
					<Card.Description>{item.title}</Card.Description>
					<Card.Title class="text-2xl">{item.value}</Card.Title>
					<Card.Action>
						<span
							class="flex size-8 items-center justify-center rounded-md bg-primary/10 text-primary"
						>
							<item.icon class="size-4" />
						</span>
					</Card.Action>
				</Card.Header>
				<Card.Content>
					<p class="text-xs text-muted-foreground">{item.desc}</p>
				</Card.Content>
			</Card.Root>
		{/each}
	</div>
</div>
