// feedbackRepository.js

let kv;

async function getKV() {
  if (!kv) {
    kv = await Deno.openKv();
  }
  return kv;
}

export async function getFeedbackCount(value) {
  const kv = await getKV();
  const result = await kv.get(["feedbacks", value.toString()]);
  if (result.value !== undefined) {
    kv.set(["feedbacks", value.toString()], result.value); // Refresh TTL
  }

  return result.value ?? 0;
}

export async function incrementFeedback(value) {
  const kv = await getKV();
  const key = ["feedbacks", value.toString()];
  const current = (await kv.get(key)).value ?? 0;
  const newValue = current + 1;
  await kv.set(key, newValue);
  return newValue;
}
