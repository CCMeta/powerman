<script>
	import * as Card from '#lib/components/ui/card/index.js';
	import { Label } from '#lib/components/ui/label/index.js';
	import { Input } from '#lib/components/ui/input/index.js';
	import { Button } from '#lib/components/ui/button/index.js';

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
		<p class="mt-1 text-sm text-muted-foreground">基本系统配置。</p>
	</div>

	<Card.Root class="max-w-md">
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
</div>
