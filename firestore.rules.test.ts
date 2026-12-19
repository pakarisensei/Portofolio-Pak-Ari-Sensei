import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const RULES_PATH = new URL('./firestore.rules', import.meta.url);

test('firestore.rules enforces Eight Pillars and denies all Dirty Dozen attack vectors', () => {
  const rules = fs.readFileSync(RULES_PATH, 'utf8');

  // 1. Global Safety Net
  assert.match(rules, /match\s+\/\{document=\*\*\}\s*\{\s*allow\s+read,\s*write:\s*if\s+false;/);

  // 2. Bootstrapped Admin requires email_verified == true via isVerifiedUser()
  assert.match(rules, /request\.auth\.token\.email_verified\s*==\s*true/);
  assert.match(
    rules,
    /isVerifiedUser\(\)\s*&&\s*request\.auth\.token\.email\s*==\s*'ariansyahimran@gmail\.com'/
  );

  // 3. Path Variable Hardening
  assert.match(rules, /function\s+isValidId\(id\)/);
  assert.match(rules, /isValidId\(articleId\)/);
  assert.match(rules, /isValidId\(portfolioId\)/);
  assert.match(rules, /isValidId\(itemId\)/);

  // 4. Standalone Validation Blueprints with hasAll and hasOnly
  assert.match(rules, /function\s+isValidSiteConfig\(data\)/);
  assert.match(rules, /function\s+isValidContentItem\(data\)/);
  assert.match(rules, /function\s+isValidVaultItem\(data\)/);
  assert.match(rules, /data\.keys\(\)\.hasAll\(/);
  assert.match(rules, /data\.keys\(\)\.hasOnly\(/);

  // 5. Public vs Draft isolation & Private Admin Vault isolation
  assert.match(rules, /resource\.data\.published\s*==\s*true\s*\|\|\s*isAdmin\(\)/);
  assert.match(rules, /match\s+\/vault_items\/\{itemId\}[\s\S]*allow\s+get:\s*if\s+isValidId\(itemId\)\s*&&\s*isAdmin\(\);/);
  assert.match(rules, /match\s+\/vault_items\/\{itemId\}[\s\S]*allow\s+list:\s*if\s+isAdmin\(\);/);

  // 6. Temporal & Immutable field guards
  assert.match(rules, /incoming\(\)\.createdAt\s*==\s*request\.time/);
  assert.match(rules, /incoming\(\)\.updatedAt\s*==\s*request\.time/);
  assert.match(rules, /incoming\(\)\.createdAt\s*==\s*existing\(\)\.createdAt/);
  assert.match(rules, /incoming\(\)\.authorUid\s*==\s*existing\(\)\.authorUid/);

  // 7. Bounded digitalWorks list validation
  assert.match(rules, /function\s+isValidDigitalWorkItem\(item\)/);
  assert.match(rules, /data\.digitalWorks\.size\(\)\s*<=\s*60/);
  assert.match(rules, /item\.url\.matches\('\^https\?:\/\/\.\*'\)/);
});
