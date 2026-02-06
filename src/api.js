export function mockSubmit(data) {
  return new Promise((resolve, reject) => {
    const random = Math.random();

    // delayed success
    if (random < 0.3) {
      setTimeout(() => {
        resolve({ status: 200, data });
      }, 5000 + Math.random() * 5000);
      return;
    }

    // temporary failure
    if (random < 0.6) {
      setTimeout(() => {
        reject({ status: 503 });
      }, 1000);
      return;
    }

    // immediate success
    setTimeout(() => {
      resolve({ status: 200, data });
    }, 1000);
  });
}
