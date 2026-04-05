import { getAccessTokenFromEnv } from 'jooja-quick-auth';

async function main() {
  const accessToken = await getAccessTokenFromEnv();

  const notionVersion = process.env.NOTION_VERSION || '2022-06-28';

  const res = await fetch('https://api.notion.com/v1/users/me', {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Notion-Version': notionVersion
    }
  });

  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Notion API failed: ${res.status} ${text}`);
  }

  const json = JSON.parse(text);

  console.log('Notion user:');
  console.log(`- name: ${json?.name ?? '(no name)'}`);
  console.log(`- id:   ${json?.id ?? '(no id)'}`);
  console.log(`- type: ${json?.type ?? '(no type)'}`);
  if (json?.person?.email) console.log(`- email: ${json.person.email}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
