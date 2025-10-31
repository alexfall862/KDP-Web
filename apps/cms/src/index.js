'use strict'

async function ensurePublicReadPermissions(strapi) {
  // Get the "public" role for the Users & Permissions plugin
  const publicRole = await strapi.db
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } })

  if (!publicRole) {
    strapi.log.warn('Public role not found; Users & Permissions plugin may be missing.')
    return
  }

  const actions = [
    'api::organization.organization.find',
    'api::organization.organization.findOne',
    'api::person.person.find',
    'api::person.person.findOne',
    'api::press-release.press-release.find',
    'api::press-release.press-release.findOne',
  ]

  // Upsert each permission and enable it
  for (const action of actions) {
    const existing = await strapi.db
      .query('plugin::users-permissions.permission')
      .findOne({ where: { action, role: publicRole.id } })

    if (existing) {
      if (!existing.enabled) {
        await strapi.db
          .query('plugin::users-permissions.permission')
          .update({ where: { id: existing.id }, data: { enabled: true } })
      }
    } else {
      await strapi.db
        .query('plugin::users-permissions.permission')
        .create({ data: { action, role: publicRole.id, enabled: true } })
    }
  }

  strapi.log.info('Enabled Public role read permissions for Organization, Person, and Press Release.')
}

module.exports = {
  register() {},
  async bootstrap({ strapi }) {
    // ---- Seed minimal data if empty ----
    const orgCount = await strapi.db.query('api::organization.organization').count()
    if (orgCount === 0) {
      await strapi.db.query('api::organization.organization').createMany({
        data: [
          { name: 'Kansas Democratic Party', type: 'state_party', scope: 'statewide', status: 'active', slug: 'kansas-democratic-party' },
          { name: 'Douglas County Democrats', type: 'county_party', scope: 'county', status: 'active', slug: 'douglas-county-democrats', county: 'Douglas' },
          { name: 'Johnson County Democrats', type: 'county_party', scope: 'county', status: 'active', slug: 'johnson-county-democrats', county: 'Johnson' },
        ],
      })
    }

    const peopleCount = await strapi.db.query('api::person.person').count()
    if (peopleCount === 0) {
      await strapi.db.query('api::person.person').createMany({
        data: [
          { name: 'Alex Example', slug: 'alex-example', role: ['chair'], status: 'active' },
          { name: 'Riley Sample', slug: 'riley-sample', role: ['treasurer'], status: 'active' },
        ],
      })
    }

    const pressCount = await strapi.db.query('api::press-release.press-release').count()
    if (pressCount === 0) {
      await strapi.db.query('api::press-release.press-release').createMany({
        data: [
          { title: 'KDP Launches New Site', slug: 'kdp-launches-new-site', publishedAt: new Date(), author_text: 'KDP Communications', summary: 'New proof-of-concept site goes live.', body: '<p>Hello Kansas!</p>' },
          { title: 'Organizing Weekend', slug: 'organizing-weekend', publishedAt: new Date(), author_text: 'KDP Field Team', summary: 'Join county parties across Kansas.', body: '<p>Sign up today.</p>' },
        ],
      })
    }

    // ---- Ensure Public role has read permissions for our APIs ----
    await ensurePublicReadPermissions(strapi)
  },
}