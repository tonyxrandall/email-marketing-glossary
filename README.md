# Email Marketing Glossary

![Email Marketing Glossary Logo](/assets/og-image.jpg)

The email marketing glossary you always wanted. 

Brought to you by [Jason Rodriguez](https://rodriguezcommaj.com) and [The Better Email](https://thebetter.email). 

## Environment

The Email Marketing Glossary is a fairly simple [Jekyll](https://jekyllrb.com) website. Get started installing Jekyll but [following the guide](https://jekyllrb.com/docs/installation/).

It takes advantage of [Jekyll Collections](https://jekyllrb.com/docs/collections/), with each letter section getting its own subdirectory in the overall *Terms* collection. Please maintain this structure when contributing. 

Each entry is a markdown file with the extension `.md`, with the term being defined as the name of the file. 

## Contribution Notes

Contributions are welcome! Feel free to submit a pull request with:

- Additions to the Glossary
- Corrections to existing entries
- Links to additional resources for entries

When writing entries, please include:

- The term name in the `term:` frontmatter of the entry
- Any other interchangeable terms in the `aka:` frontmatter of the entry
- A short definition in the `definition:` frontmatter of the entry
- Any additional information in the body of the entry markdown file
- Links to additional resources after a `## Additional Resources` heading in the body of the entry markdown file
- Some fun, casual, and inclusive language! Keep it lighthearted! 

When in doubt, look at existing entries to see how to format new entries. 

As the owner of this repo, I (Jason) will review all pull requests and reserve the right to update, approve, and reject changes at my discretion. 

Feel free to fork this repo. It's released under the [MIT License](LICENSE).

## Deploy your copy

Set `url` in `_config.yml` to your hosting origin and `baseurl` to the site path if it is hosted in a subdirectory (for example, `/email-marketing-glossary`). Use an empty `baseurl` when deploying at the domain root.

From the repository root, install the locked gems and build into a fresh output directory outside the checkout:

```sh
BUNDLE_FROZEN=true bundle install
BUNDLE_FROZEN=true bundle exec ruby -e 'require "jekyll"; Jekyll::Cache.disable_disk_cache!; load Gem.bin_path("jekyll", "jekyll")' -- build --destination ../glossary-public
```

Publish the contents of `../glossary-public` to your static host. The checked-in `_site` directory contains an earlier build. The build command disables Jekyll's disk cache so it can build without touching the checked-in `.jekyll-cache`.

The lockfile uses gems compatible with Ruby 3.1.7. Preserve the included MIT license and its copyright notice when publishing.
