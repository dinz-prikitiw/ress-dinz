export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ message: "Only POST allowed" });

  const { username, password, domain } = req.body;

  const apiKey = 'ptla_WYIMg1J5vQ3gkzmDlp43bKFwS1691HEQw76pKyKYaCx';
  const panelUrl = 'https://danzprivate.slebeww.biz.id';
  const eggId = 15;
  const locationId = 5;
  const allocationId = 1;
  const dockerImage = 'node.jd';

  // 1. Create user
  const userRes = await fetch(`${panelUrl}/api/application/users`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Accept": "Application/vnd.pterodactyl.v1+json"
    },
    body: JSON.stringify({
      username,
      email: `${username}@example.com`,
      first_name: username,
      last_name: "User",
      password
    })
  });
  const user = await userRes.json();

  if (!user?.attributes?.id) {
    return res.status(400).json({ message: "Gagal buat user", error: user });
  }

  const userId = user.attributes.id;

  // 2. Create server
  const serverRes = await fetch(`${panelUrl}/api/application/servers`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Accept": "Application/vnd.pterodactyl.v1+json"
    },
    body: JSON.stringify({
      name: username,
      user: userId,
      egg: eggId,
      docker_image: dockerImage,
      startup: "npm start",
      environment: { NODE_VERSION: "18" },
      limits: { memory: 1024, swap: 0, disk: 5000, io: 500, cpu: 100 },
      feature_limits: { databases: 1, allocations: 1 },
      allocation: { default: allocationId },
      deploy: { locations: [locationId], dedicated_ip: false, port_range: [] },
      start_on_completion: true
    })
  });

  const server = await serverRes.json();

  if (!server?.attributes?.identifier) {
    return res.status(400).json({ message: "Gagal buat server", error: server });
  }

  return res.status(200).json({
    message: `Panel berhasil dibuat! ID: ${server.attributes.identifier}`
  });
}