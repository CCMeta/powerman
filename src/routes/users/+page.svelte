<script>
	import * as Card from '#lib/components/ui/card/index.js';
	import * as Table from '#lib/components/ui/table/index.js';
	import { Badge } from '#lib/components/ui/badge/index.js';

	const users = [
		{ id: 1, name: '张三', role: '管理员', active: true },
		{ id: 2, name: '李四', role: '编辑', active: true },
		{ id: 3, name: '王五', role: '访客', active: false }
	];
</script>

<div class="space-y-6">
	<div>
		<h1 class="text-2xl font-semibold">用户</h1>
		<p class="mt-1 text-sm text-muted-foreground">管理系统用户列表。</p>
	</div>

	<Card.Root>
		<Card.Content>
			<Table.Root>
				<Table.Header>
					<Table.Row>
						<Table.Head class="w-16">ID</Table.Head>
						<Table.Head>姓名</Table.Head>
						<Table.Head>角色</Table.Head>
						<Table.Head>状态</Table.Head>
					</Table.Row>
				</Table.Header>
				<Table.Body>
					{#each users as user (user.id)}
						<Table.Row>
							<Table.Cell>{user.id}</Table.Cell>
							<Table.Cell class="font-medium">{user.name}</Table.Cell>
							<Table.Cell class="text-muted-foreground">{user.role}</Table.Cell>
							<Table.Cell>
								<Badge variant={user.active ? 'default' : 'secondary'}>
									{user.active ? '启用' : '停用'}
								</Badge>
							</Table.Cell>
						</Table.Row>
					{/each}
				</Table.Body>
			</Table.Root>
		</Card.Content>
	</Card.Root>
</div>
