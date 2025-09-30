// Test script for Content Library seeding functionality
import { executeContentLibrarySeeding } from './server/seed-content-library.ts';

console.log('🧪 Testing Content Library Seeding Functionality...');
console.log('==========================================\n');

async function testSeeding() {
  try {
    console.log('⏳ Starting content library seeding...');
    const startTime = Date.now();
    
    // Execute the seeding
    const result = await executeContentLibrarySeeding();
    
    const endTime = Date.now();
    const duration = (endTime - startTime) / 1000;
    
    console.log('\n✅ SEEDING COMPLETED SUCCESSFULLY!');
    console.log('==========================================');
    console.log(`⏱️  Duration: ${duration}s`);
    console.log('\n📊 RESULTS SUMMARY:');
    console.log('------------------');
    console.log(`📁 Categories Created: ${result.categoriesCreated || 0}`);
    console.log(`🏷️  Tags Created: ${result.tagsCreated || 0}`);
    console.log(`📄 Content Items Created: ${result.contentItemsCreated || 0}`);
    console.log(`📚 Collections Created: ${result.collectionsCreated || 0}`);
    
    // Success criteria verification
    console.log('\n🎯 SUCCESS CRITERIA VERIFICATION:');
    console.log('--------------------------------');
    console.log(`✅ Content Items >= 34: ${result.contentItemsCreated >= 34 ? 'PASS' : 'FAIL'} (${result.contentItemsCreated}/34)`);
    console.log(`✅ Categories Created: ${result.categoriesCreated > 0 ? 'PASS' : 'FAIL'} (${result.categoriesCreated})`);
    console.log(`✅ Tags Created: ${result.tagsCreated > 0 ? 'PASS' : 'FAIL'} (${result.tagsCreated})`);
    console.log(`✅ Collections Created: ${result.collectionsCreated >= 0 ? 'PASS' : 'FAIL'} (${result.collectionsCreated})`);
    
    if (result.contentItemsCreated >= 34) {
      console.log('\n🎉 CONTENT LIBRARY SEEDING SUCCESSFUL!');
      console.log('All 34+ content items created successfully.');
    } else {
      console.log('\n❌ CONTENT LIBRARY SEEDING INSUFFICIENT!');
      console.log(`Only ${result.contentItemsCreated} content items created, need 34+.`);
    }
    
  } catch (error) {
    console.error('\n❌ SEEDING FAILED!');
    console.error('================');
    console.error('Error:', error.message);
    console.error('Stack:', error.stack);
  }
}

// Run the test
testSeeding();