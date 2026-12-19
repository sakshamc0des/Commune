const TEST_DATABASE_SEGMENT = /(^|[-_])(test|testing|qa)([-_]|$)/i;

export function assertSafeTestDatabase({
  uri,
  nodeEnv,
  productionUris = [],
}) {
  if (nodeEnv !== 'test') {
    throw new Error('QA seeding requires NODE_ENV=test');
  }
  if (!uri) {
    throw new Error('QA seeding requires an explicit MONGODB_TEST_URI');
  }
  if (productionUris.filter(Boolean).includes(uri)) {
    throw new Error('QA seed URI must not match MONGODB_URI or MONGO_URI');
  }

  let parsed;
  try {
    parsed = new URL(uri);
  } catch {
    throw new Error('MONGODB_TEST_URI must be a valid MongoDB URI');
  }
  if (!['mongodb:', 'mongodb+srv:'].includes(parsed.protocol)) {
    throw new Error('MONGODB_TEST_URI must use the MongoDB protocol');
  }

  const databaseName = decodeURIComponent(parsed.pathname.replace(/^\/+/, ''));
  if (!databaseName || !TEST_DATABASE_SEGMENT.test(databaseName)) {
    throw new Error('MONGODB_TEST_URI must name an isolated database containing test, testing, or qa');
  }

  return databaseName;
}
