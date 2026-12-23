<template>
<section class="section">
<div class="container">
<div class="contact-grid">
<div class="contact-side-block">
<p class="eyebrow-text">Start a project</p>
<h1 class="heading-section">Let's talk about your space.</h1>
<p class="text-body">
                Send a quick message to start the conversation, or share a
                fuller brief if you already know what you need. We read every
                enquiry and reply personally.
              </p>
<p class="text-meta">Prefer to email?</p>
<a class="text-body" href="mailto:hello@uloobi.com">hello@uloobi.com</a>
</div>
<div>
<div class="w-tabs" data-current="Tab 1" data-duration-in="300" data-duration-out="100" data-easing="ease">
<div class="contact-menu-block w-tab-menu" role="tablist">
<a aria-controls="w-tabs-0-data-w-pane-0" aria-selected="true" class="contact-tab-btn w-inline-block w-tab-link w--current" data-w-tab="Tab 1" href="#w-tabs-0-data-w-pane-0" id="w-tabs-0-data-w-tab-0" role="tab"><div>Quick message</div></a><a aria-controls="w-tabs-0-data-w-pane-1" aria-selected="false" class="contact-tab-btn w-inline-block w-tab-link" data-w-tab="Tab 2" href="#w-tabs-0-data-w-pane-1" id="w-tabs-0-data-w-tab-1" role="tab" tabindex="-1"><div>Full project brief</div></a>
</div>
<div class="w-tab-content">
<div aria-labelledby="w-tabs-0-data-w-tab-0" class="w-tab-pane w--tab-active" data-w-tab="Tab 1" id="w-tabs-0-data-w-pane-0" role="tabpanel">
<div>
<NetlifyForm name="quick-message" subject="New quick message">
<div class="contact-row-single">
<div class="contact-field-block">
<label class="contact-label-text" for="q-name">Your name</label><input class="contact-input-field w-input" id="q-name" maxlength="256" name="name" autocomplete="name" placeholder="Your name" required="" type="text"/>
</div>
<div class="contact-field-block">
<label class="contact-label-text" for="q-email">Email</label><input class="contact-input-field w-input" id="q-email" maxlength="256" name="email" autocomplete="email" placeholder="you@example.com" required="" type="email"/>
</div>
</div>
<div class="contact-row-single">
<div class="contact-field-block">
<label class="contact-label-text" for="q-whatsapp">WhatsApp number</label><input class="contact-input-field w-input" id="q-whatsapp" maxlength="256" name="WhatsApp" placeholder="0801 234 5678" type="tel"/>
</div>
<div class="contact-field-block">
<label class="contact-label-text" for="q-type">Project type</label><select class="contact-input-field w-select" id="q-type" name="Project type">
<option value="">Select one</option>
<option value="Residential">Residential</option>
<option value="Commercial">Commercial</option>
<option value="Hospitality">Hospitality</option>
<option value="Exterior">Exterior</option>
<option value="Consultation only">
                                  Consultation only
                                </option>
<option value="Something else">
                                  Something else
                                </option>
</select>
</div>
</div>
<div class="contact-field-block">
<label class="contact-label-text" for="q-message">Message</label><textarea class="contact-input-field contact-textarea-field w-input" id="q-message" maxlength="5000" name="message" placeholder="Tell us a little about the space and what you have in mind"></textarea>
</div>
</NetlifyForm>
</div>
</div>
<div aria-labelledby="w-tabs-0-data-w-tab-1" class="w-tab-pane" data-w-tab="Tab 2" id="w-tabs-0-data-w-pane-1" role="tabpanel">
<div>
<NetlifyForm name="full-project-brief" subject="New project brief">
<div class="contact-row-block">
<div class="contact-field-block">
<label class="contact-label-text" for="f-name">Your name</label><input class="contact-input-field w-input" id="f-name" maxlength="256" name="name" autocomplete="name" placeholder="Your name" required="" type="text"/>
</div>
<div class="contact-field-block">
<label class="contact-label-text" for="f-email">Email</label><input class="contact-input-field w-input" id="f-email" maxlength="256" name="email" autocomplete="email" placeholder="you@example.com" required="" type="email"/>
</div>
</div>
<div class="contact-row-block">
<div class="contact-field-block">
<label class="contact-label-text" for="f-whatsapp">WhatsApp number</label><input class="contact-input-field w-input" id="f-whatsapp" maxlength="256" name="WhatsApp" placeholder="0801 234 5678" type="tel"/>
</div>
<div class="contact-field-block">
<label class="contact-label-text" for="f-type">Project type</label><select class="contact-input-field w-select" id="f-type" name="Project type">
<option value="">Select one</option>
<option value="Residential">Residential</option>
<option value="Commercial">Commercial</option>
<option value="Hospitality">Hospitality</option>
<option value="Exterior">Exterior</option>
<option value="Consultation only">
                                  Consultation only
                                </option>
<option value="Something else">
                                  Something else
                                </option>
</select>
</div>
</div>
<div class="contact-row-block">
<div class="contact-field-block">
<label class="contact-label-text" for="f-location">Project location (city and state)</label><input class="contact-input-field w-input" id="f-location" maxlength="256" name="Project location" placeholder="For example, Lekki, Lagos" type="text"/>
</div>
<div class="contact-field-block">
<label class="contact-label-text" for="f-stage">Property stage</label><select class="contact-input-field w-select" id="f-stage" name="Property stage">
<option value="">Select one</option>
<option value="New build">New build</option>
<option value="Renovation">Renovation</option>
<option value="Existing space">
                                  Existing space
                                </option>
<option value="Not purchased yet">
                                  Not purchased yet
                                </option>
</select>
</div>
</div>
<div class="contact-field-block">
<div class="contact-label-text contact-services-label" id="f-services">Services needed</div>
<div aria-labelledby="f-services" class="contact-checks-block" role="group">
<label class="w-checkbox"><input class="w-checkbox-input" name="Services needed" type="checkbox" value="Interior design"/><span class="w-form-label">Interior design</span></label><label class="w-checkbox"><input class="w-checkbox-input" name="Services needed" type="checkbox" value="Exterior design"/><span class="w-form-label">Exterior design</span></label><label class="w-checkbox"><input class="w-checkbox-input" name="Services needed" type="checkbox" value="Space planning"/><span class="w-form-label">Space planning</span></label><label class="w-checkbox"><input class="w-checkbox-input" name="Services needed" type="checkbox" value="3D visualisation"/><span class="w-form-label">3D visualisation</span></label><label class="w-checkbox"><input class="w-checkbox-input" name="Services needed" type="checkbox" value="Furniture and styling"/><span class="w-form-label">Furniture and styling</span></label><label class="w-checkbox"><input class="w-checkbox-input" name="Services needed" type="checkbox" value="Technical drawings"/><span class="w-form-label">Technical drawings</span></label><label class="w-checkbox"><input class="w-checkbox-input" name="Services needed" type="checkbox" value="Site coordination"/><span class="w-form-label">Site coordination</span></label><label class="w-checkbox"><input class="w-checkbox-input" name="Services needed" type="checkbox" value="Design consultation"/><span class="w-form-label">Design consultation</span></label>
</div>
</div>
<div class="contact-row-block">
<div class="contact-field-block">
<label class="contact-label-text" for="f-size">Approximate size</label><input class="contact-input-field w-input" id="f-size" maxlength="256" name="Approximate size" placeholder="For example, 3 bedrooms or 120 sqm" type="text"/>
</div>
<div class="contact-field-block">
<label class="contact-label-text" for="f-budget">Budget range</label><select class="contact-input-field w-select" id="f-budget" name="Budget range">
<option value="">Select one</option>
<option value="Under 5 million naira">
                                  Under ₦5 million
                                </option>
<option value="5 to 15 million naira">
                                  ₦5 to ₦15 million
                                </option>
<option value="15 to 50 million naira">
                                  ₦15 to ₦50 million
                                </option>
<option value="50 million naira and above">
                                  ₦50 million and above
                                </option>
<option value="Prefer not to say">
                                  Prefer not to say
                                </option>
</select>
</div>
</div>
<div class="contact-row-block">
<div class="contact-field-block">
<label class="contact-label-text" for="f-start">Target start date</label><input class="contact-input-field w-input" id="f-start" maxlength="256" name="Target start date" placeholder="For example, March 2027" type="text"/>
</div>
<div class="contact-field-block">
<label class="contact-label-text" for="f-source">How did you hear about us?</label><select class="contact-input-field w-select" id="f-source" name="How they heard">
<option value="">Select one</option>
<option value="Instagram">Instagram</option>
<option value="Referral">Referral</option>
<option value="Search">Search</option>
<option value="Other">Other</option>
</select>
</div>
</div>
<div class="contact-field-block">
<label class="contact-label-text" for="f-message">About the project</label><textarea class="contact-input-field contact-textarea-field w-input" id="f-message" maxlength="5000" name="message" placeholder="Tell us about the space, how it is used, and anything you already have in mind"></textarea>
</div>
<div class="contact-field-block">
<label class="contact-label-text" for="f-file">Plans or photos (optional, one file up to 7 MB)</label><input class="contact-input-field w-input" id="f-file" name="Plans or photos" type="file"/>
</div>
</NetlifyForm>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
</template>

<script setup lang="ts">
const metaDef = useDefault('meta')

useSeoMeta({
  ...metaDef,
  title: 'Contact | Ulo Obi Studio',
  ogTitle: 'Contact | Ulo Obi Studio',
  description: 'Send a quick message to start the conversation, or share a fuller brief if you already know what you need. We read every enquiry and reply',
  ogDescription: 'Send a quick message to start the conversation, or share a fuller brief if you already know what you need. We read every enquiry and reply'
})
</script>
