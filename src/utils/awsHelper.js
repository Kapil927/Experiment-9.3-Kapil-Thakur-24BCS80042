export const fakeServers = [
  { id: "EC2-1", region: "us-east-1", status: "Healthy", latency: "54ms" },
  { id: "EC2-2", region: "us-west-2", status: "Healthy", latency: "63ms" },
  { id: "EC2-3", region: "ap-south-1", status: "Healthy", latency: "48ms" },
];

export function simulateLoadBalancing() {
  const randomServer = fakeServers[Math.floor(Math.random() * fakeServers.length)];
  return new Promise((resolve) => {
    setTimeout(() => resolve(randomServer), 1000);
  });
}
