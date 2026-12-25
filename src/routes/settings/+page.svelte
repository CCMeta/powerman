<script>
	import * as Card from '#lib/components/ui/card/index.js';
	import { Label } from '#lib/components/ui/label/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import { theme, THEME_COLORS } from '#lib/theme.svelte.js';

	let siteName = $state('PowerMan 后台管理');
	let saved = $state(false);

	/** @param {SubmitEvent} event */
	function handleSubmit(event) {
		event.preventDefault();
		saved = true;
	}
</script>

<div class="space-y-6">
	<div>
		<h1 class="text-2xl font-semibold">设置</h1>
		<p class="mt-1 text-sm text-muted-foreground">基本系统与外观配置。</p>
	</div>

	<div class="grid max-w-2xl gap-6">
		<Card.Root>
			<Card.Header>
				<Card.Title>常规设置</Card.Title>
				<Card.Description>修改后台的基础显示信息。</Card.Description>
			</Card.Header>
			<Card.Content>
				<form onsubmit={handleSubmit} class="space-y-4">
					<div class="space-y-2">
						<Label for="site-name">系统名称</Label>
						<Input id="site-name" bind:value={siteName} oninput={() => (saved = false)} />
					</div>

					<div class="flex items-center gap-3">
						<Button type="submit">保存</Button>
						{#if saved}
							<span class="text-sm text-muted-foreground">已保存（示例）</span>
						{/if}
					</div>
				</form>
			</Card.Content>
		</Card.Root>

		<Card.Root>
			<Card.Header>
				<Card.Title>外观主题</Card.Title>
				<Card.Description>切换主色调与明暗模式，配置会自动保存到本地。</Card.Description>
			</Card.Header>
			<Card.Content class="space-y-4">
				<div class="space-y-2">
					<Label>主题色</Label>
					<div class="flex flex-wrap gap-2">
						{#each THEME_COLORS as item (item.id)}
							<Button
								variant={theme.color === item.id ? 'default' : 'outline'}
								size="sm"
								onclick={() => theme.setColor(item.id)}
							>
								<span
									class={[
										'size-2.5 rounded-full',
										item.dot,
										theme.color === item.id && 'ring-1 ring-primary-foreground/80'
									]}
								></span>
								<span>{item.label}</span>
							</Button>
						{/each}
					</div>
				</div>

				<div class="space-y-2">
					<Label>显示模式</Label>
					<div class="flex gap-2">
						<Button
							variant={!theme.dark ? 'default' : 'outline'}
							size="sm"
							onclick={() => theme.setDark(false)}
						>
							浅色
						</Button>
						<Button
							variant={theme.dark ? 'default' : 'outline'}
							size="sm"
							onclick={() => theme.setDark(true)}
						>
							深色
						</Button>
					</div>
				</div>
			</Card.Content>
		</Card.Root>
	</div>
</div>
